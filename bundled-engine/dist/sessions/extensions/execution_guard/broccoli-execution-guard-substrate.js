/**
 * broccoli-execution-guard-substrate.ts
 *
 * In-memory zero-GC Broccolidb substrate for tool execution batch segments,
 * loop guardrail records, and SLA health auditing (Phase 94 / ADR-046 / Target #85).
 */
import { DEFAULT_TOOL_EXECUTION_GUARD_CONFIG } from "../../../core/contracts/tool-execution-segment.contracts.js";
export class BroccoliExecutionGuardSubstrate {
    config = { ...DEFAULT_TOOL_EXECUTION_GUARD_CONFIG };
    violations = new Map();
    violationRecords = [];
    latestSegments = [];
    totalPlansPlanned = 0;
    totalSegmentsExecuted = 0;
    totalViolationsDetected = 0;
    parallelBatchesCreated = 0;
    sequentialBarriersEnforced = 0;
    blockedInvocations = 0;
    abortedTurns = 0;
    undoStack = [];
    redoStack = [];
    static MAX_UNDO_STACK = 50;
    // BroccoliDB Hybrid Persistence Tables
    dbKernel;
    violationsTable;
    segmentsTable;
    auditsTable;
    constructor(dbKernel) {
        if (dbKernel) {
            this.dbKernel = dbKernel;
            this.violationsTable = dbKernel.getTable("tool_loop_violations");
            this.segmentsTable = dbKernel.getTable("tool_execution_segments");
            this.auditsTable = dbKernel.getTable("tool_execution_audits");
        }
    }
    // ---------------------------------------------------------------------------
    // Configuration
    // ---------------------------------------------------------------------------
    setConfig(config) {
        const normalized = { ...config };
        if (normalized.maxDuplicateExecutions !== undefined && normalized.maxConsecutiveIdenticalCalls === undefined) {
            normalized.maxConsecutiveIdenticalCalls = normalized.maxDuplicateExecutions;
        }
        if (normalized.defaultMutating !== undefined && normalized.failSafeMutatingDefault === undefined) {
            normalized.failSafeMutatingDefault = normalized.defaultMutating;
        }
        const prev = this.exportSnapshot();
        this.config = { ...this.config, ...normalized };
        this.pushUndoRecord("config_change", prev);
    }
    getConfig() {
        return { ...this.config };
    }
    // ---------------------------------------------------------------------------
    // Mutation Snapshot & Undo/Redo Engine
    // ---------------------------------------------------------------------------
    pushUndoRecord(mutationType, prev) {
        this.undoStack.push({
            mutationType,
            previousSnapshot: prev,
            nextSnapshot: this.exportSnapshot(),
            timestampMs: Date.now(),
        });
        if (this.undoStack.length > BroccoliExecutionGuardSubstrate.MAX_UNDO_STACK) {
            this.undoStack.shift();
        }
        this.redoStack.length = 0;
    }
    undo() {
        const record = this.undoStack.pop();
        if (!record)
            return false;
        this.redoStack.push({
            mutationType: record.mutationType,
            previousSnapshot: this.exportSnapshot(),
            nextSnapshot: record.previousSnapshot,
            timestampMs: Date.now(),
        });
        this.importSnapshot(record.previousSnapshot);
        return true;
    }
    redo() {
        const record = this.redoStack.pop();
        if (!record)
            return false;
        this.undoStack.push({
            mutationType: record.mutationType,
            previousSnapshot: this.exportSnapshot(),
            nextSnapshot: record.nextSnapshot,
            timestampMs: Date.now(),
        });
        this.importSnapshot(record.nextSnapshot);
        return true;
    }
    getUndoStackDepth() {
        return this.undoStack.length;
    }
    getRedoStackDepth() {
        return this.redoStack.length;
    }
    // ---------------------------------------------------------------------------
    // Violations & Segments Management
    // ---------------------------------------------------------------------------
    recordViolation(record) {
        const prev = this.exportSnapshot();
        this.violationRecords.push(record);
        if (this.violationRecords.length > 500) {
            this.violationRecords.shift();
        }
        const id = `viol-${record.toolName}-${record.frameIndex}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        const row = {
            id,
            frameIndex: record.frameIndex,
            toolName: record.toolName,
            argsHash: record.argsHash,
            repetitionCount: record.repetitionCount,
            actionTaken: record.actionTaken,
            timestamp: record.timestamp,
        };
        this.violations.set(id, row);
        this.totalViolationsDetected++;
        if (record.actionTaken === "block_synthetic") {
            this.blockedInvocations++;
        }
        else if (record.actionTaken === "abort_turn") {
            this.abortedTurns++;
        }
        if (this.violationsTable) {
            this.violationsTable.put(id, row);
        }
        this.pushUndoRecord("record_violation", prev);
    }
    getViolations() {
        return this.violationRecords;
    }
    getViolationRows() {
        return Array.from(this.violations.values());
    }
    getViolation(id) {
        return this.violations.get(id);
    }
    removeViolation(id) {
        const exists = this.violations.has(id);
        if (!exists)
            return false;
        const prev = this.exportSnapshot();
        this.violations.delete(id);
        if (this.violationsTable)
            this.violationsTable.delete(id);
        this.pushUndoRecord("clear", prev);
        return true;
    }
    setLatestSegments(segments) {
        this.latestSegments = [...segments];
        this.totalPlansPlanned++;
        this.totalSegmentsExecuted += segments.length;
        for (const seg of segments) {
            if (seg.mode === "parallel") {
                this.parallelBatchesCreated++;
            }
            else if (seg.isMutating) {
                this.sequentialBarriersEnforced++;
            }
            if (this.segmentsTable) {
                const segId = `seg-${Date.now()}-${seg.segmentIndex}`;
                const row = {
                    id: segId,
                    planId: `plan-${this.totalPlansPlanned}`,
                    segmentIndex: seg.segmentIndex,
                    mode: seg.mode,
                    toolCount: seg.toolCalls.length,
                    toolNames: seg.toolCalls.map((c) => c.toolName),
                    isMutating: seg.isMutating,
                    timestamp: Date.now(),
                };
                this.segmentsTable.put(segId, row);
            }
        }
    }
    getLatestSegments() {
        return this.latestSegments;
    }
    getPlans() {
        return this.latestSegments;
    }
    getPlanById(planId) {
        if (this.segmentsTable) {
            const row = this.segmentsTable.get(planId);
            if (row)
                return row;
        }
        return this.latestSegments.find((s, idx) => `plan-${idx}` === planId ||
            `seg-${idx}` === planId ||
            String(s.segmentIndex) === planId ||
            String(idx) === planId);
    }
    getGroupedPlans(groupBy = "mode", sortBy = "segmentIndex", direction = "asc") {
        const lanes = new Map();
        for (const seg of this.latestSegments) {
            let key = "sequential";
            if (groupBy === "mode" || groupBy === "hasParallel") {
                key = seg.mode;
            }
            else if (groupBy === "isMutating") {
                key = seg.isMutating ? "mutating" : "read_only";
            }
            else if (groupBy === "totalCalls" || groupBy === "segmentCount") {
                key = `calls_${seg.toolCalls.length}`;
            }
            else {
                key = seg.mode;
            }
            if (!lanes.has(key))
                lanes.set(key, []);
            lanes.get(key).push({
                id: `seg-${seg.segmentIndex}`,
                frameIndex: seg.segmentIndex,
                toolName: seg.toolCalls.map((c) => c.toolName).join(", "),
                argsHash: "",
                repetitionCount: seg.toolCalls.length,
                actionTaken: seg.mode,
                timestamp: Date.now(),
            });
        }
        const result = [];
        for (const [key, items] of lanes.entries()) {
            result.push({
                key,
                title: key.toUpperCase(),
                count: items.length,
                violations: items,
            });
        }
        return result;
    }
    queryPlansDsl(filter) {
        const parsed = typeof filter === "string" ? this.parseDslQuery(filter) : filter;
        return this.latestSegments.filter((seg) => {
            if (parsed.hasParallel !== undefined) {
                const isParallel = seg.mode === "parallel";
                if (isParallel !== parsed.hasParallel)
                    return false;
            }
            if (parsed.minCalls !== undefined && seg.toolCalls.length < parsed.minCalls)
                return false;
            if (parsed.maxCalls !== undefined && seg.toolCalls.length > parsed.maxCalls)
                return false;
            if (parsed.toolName && !seg.toolCalls.some((c) => c.toolName === parsed.toolName))
                return false;
            if (parsed.queryText) {
                const q = parsed.queryText.toLowerCase();
                const text = `${seg.mode} ${seg.toolCalls.map((c) => c.toolName).join(" ")}`.toLowerCase();
                if (!text.includes(q))
                    return false;
            }
            return true;
        });
    }
    bulkPurgePlans(options) {
        const prev = this.exportSnapshot();
        const count = this.latestSegments.length;
        this.latestSegments = [];
        this.pushUndoRecord("clear", prev);
        return {
            matchedCount: count,
            modifiedCount: count,
            affectedViolationIds: [],
            purgedCount: count,
        };
    }
    // ---------------------------------------------------------------------------
    // SLA Health & Metrics Telemetry
    // ---------------------------------------------------------------------------
    auditHealth() {
        let healthStatus = "optimal";
        const recommendations = [];
        const totalSegs = this.totalSegmentsExecuted;
        const parallelRatio = totalSegs === 0 ? 0 : Number(((this.parallelBatchesCreated / totalSegs) * 100).toFixed(1));
        if (this.abortedTurns > 0) {
            healthStatus = "critical";
            recommendations.push(`Detected ${this.abortedTurns} aborted turn(s) due to extreme tool repetition loops.`);
        }
        else if (this.blockedInvocations > 0) {
            healthStatus = "degraded";
            recommendations.push(`Blocked ${this.blockedInvocations} repetitive tool call invocation(s).`);
        }
        else if (this.violationRecords.length > 0) {
            healthStatus = "healthy";
            recommendations.push("Tool loop warnings active without severe blocks.");
        }
        else {
            healthStatus = "optimal";
            recommendations.push("No tool loop violations or execution abnormalities detected.");
        }
        return {
            totalPlans: this.totalPlansPlanned,
            totalSegments: this.totalSegmentsExecuted,
            totalViolations: this.totalViolationsDetected,
            blockedViolations: this.blockedInvocations,
            abortViolations: this.abortedTurns,
            parallelRatioPercent: parallelRatio,
            healthStatus,
            recommendations,
        };
    }
    getMetrics() {
        return {
            totalPlansPlanned: this.totalPlansPlanned,
            totalSegmentsExecuted: this.totalSegmentsExecuted,
            totalViolationsDetected: this.totalViolationsDetected,
            parallelBatchesCreated: this.parallelBatchesCreated,
            sequentialBarriersEnforced: this.sequentialBarriersEnforced,
            blockedInvocations: this.blockedInvocations,
            abortedTurns: this.abortedTurns,
        };
    }
    getMetricsReport() {
        const metrics = this.getMetrics();
        const violationsByTool = {};
        const violationsByAction = {};
        for (const v of this.violations.values()) {
            violationsByTool[v.toolName] = (violationsByTool[v.toolName] || 0) + 1;
            violationsByAction[v.actionTaken] = (violationsByAction[v.actionTaken] || 0) + 1;
        }
        return {
            ...metrics,
            violationsByTool,
            violationsByAction,
        };
    }
    // ---------------------------------------------------------------------------
    // Multi-Criteria Swimlanes
    // ---------------------------------------------------------------------------
    getGroupedViolations(groupBy = "toolName", sortBy = "timestamp", direction = "desc") {
        const lanes = new Map();
        const all = Array.from(this.violations.values());
        for (const v of all) {
            let key = "default";
            switch (groupBy) {
                case "toolName":
                    key = v.toolName;
                    break;
                case "actionTaken":
                    key = v.actionTaken;
                    break;
                case "frameIndex":
                    key = `frame_${v.frameIndex}`;
                    break;
            }
            if (!lanes.has(key))
                lanes.set(key, []);
            lanes.get(key).push(v);
        }
        const result = [];
        for (const [key, items] of lanes.entries()) {
            items.sort((a, b) => {
                let cmp = 0;
                if (sortBy === "timestamp")
                    cmp = b.timestamp - a.timestamp;
                else if (sortBy === "repetitionCount")
                    cmp = b.repetitionCount - a.repetitionCount;
                else if (sortBy === "frameIndex")
                    cmp = b.frameIndex - a.frameIndex;
                return direction === "asc" ? -cmp : cmp;
            });
            result.push({
                key,
                title: key.toUpperCase(),
                count: items.length,
                violations: items,
            });
        }
        return result;
    }
    // ---------------------------------------------------------------------------
    // Natural Query DSL Search Engine
    // ---------------------------------------------------------------------------
    queryViolationsDsl(query) {
        const parsed = typeof query === "string" ? this.parseDslQuery(query) : query;
        const all = Array.from(this.violations.values());
        return all.filter((v) => {
            if (parsed.toolName && v.toolName !== parsed.toolName)
                return false;
            if (parsed.action && v.actionTaken !== parsed.action)
                return false;
            if (parsed.minRepetitions !== undefined && v.repetitionCount < parsed.minRepetitions)
                return false;
            if (parsed.textTerms && parsed.textTerms.length > 0) {
                const text = `${v.id} ${v.toolName} ${v.actionTaken} ${v.argsHash}`.toLowerCase();
                if (!parsed.textTerms.every((term) => text.includes(term.toLowerCase())))
                    return false;
            }
            return true;
        });
    }
    parseDslQuery(raw) {
        const tokens = raw.trim().split(/\s+/);
        const textTerms = [];
        let toolName;
        let action;
        let minRepetitions;
        for (const tok of tokens) {
            if (tok.startsWith("tool:")) {
                toolName = tok.split(":")[1];
            }
            else if (tok.startsWith("action:")) {
                action = tok.split(":")[1];
            }
            else if (tok.startsWith("minReps:") || tok.startsWith("minRepetitions:")) {
                minRepetitions = parseInt(tok.split(":")[1], 10);
            }
            else if (tok.length > 0) {
                textTerms.push(tok);
            }
        }
        return {
            rawQuery: raw,
            toolName,
            action,
            minRepetitions,
            textTerms: textTerms.length > 0 ? textTerms : undefined,
        };
    }
    // ---------------------------------------------------------------------------
    // Atomic Bulk Mutations
    // ---------------------------------------------------------------------------
    bulkPurgeViolations(target) {
        const prev = this.exportSnapshot();
        const affectedIds = [];
        if (Array.isArray(target)) {
            for (const id of target) {
                if (this.violations.has(id)) {
                    this.violations.delete(id);
                    if (this.violationsTable)
                        this.violationsTable.delete(id);
                    affectedIds.push(id);
                }
            }
        }
        else if (target && "olderThanMs" in target && typeof target.olderThanMs === "number") {
            const cutoff = Date.now() - target.olderThanMs;
            for (const [id, row] of this.violations.entries()) {
                if (row.timestamp <= cutoff) {
                    this.violations.delete(id);
                    if (this.violationsTable)
                        this.violationsTable.delete(id);
                    affectedIds.push(id);
                }
            }
        }
        else {
            for (const id of this.violations.keys()) {
                affectedIds.push(id);
            }
            this.violations.clear();
            this.violationRecords.length = 0;
        }
        this.pushUndoRecord("clear", prev);
        return {
            matchedCount: affectedIds.length,
            modifiedCount: affectedIds.length,
            affectedViolationIds: affectedIds,
            purgedCount: affectedIds.length,
        };
    }
    // ---------------------------------------------------------------------------
    // Multi-Format Exporters
    // ---------------------------------------------------------------------------
    exportPlansMarkdown() {
        let md = `# LUMI Tool Execution Plans Report\n\n`;
        md += `**Total Plans Planned:** \`${this.totalPlansPlanned}\` | **Total Segments:** \`${this.latestSegments.length}\`\n\n`;
        md += `| Segment Index | Mode | Mutating | Tool Calls |\n`;
        md += `|---|---|---|---|\n`;
        for (const seg of this.latestSegments) {
            md += `| #${seg.segmentIndex} | \`${seg.mode}\` | ${seg.isMutating ? "Yes" : "No"} | ${seg.toolCalls.map((c) => c.toolName).join(", ")} |\n`;
        }
        return md;
    }
    exportPlansHtml() {
        return `<!DOCTYPE html>
<html>
<head><title>Tool Execution Plans</title></head>
<body>
  <h1>Tool Execution Plans</h1>
  <table border="1">
    <tr><th>Index</th><th>Mode</th><th>Mutating</th><th>Tool Calls</th></tr>
    ${this.latestSegments
            .map((s) => `<tr><td>#${s.segmentIndex}</td><td>${s.mode}</td><td>${s.isMutating ? "Yes" : "No"}</td><td>${s.toolCalls.map((c) => c.toolName).join(", ")}</td></tr>`)
            .join("")}
  </table>
</body>
</html>`;
    }
    exportPlansCsv() {
        const header = "segmentIndex,mode,isMutating,toolCount,toolNames\n";
        const rows = this.latestSegments
            .map((s) => `${s.segmentIndex},"${s.mode}",${s.isMutating},${s.toolCalls.length},"${s.toolCalls.map((c) => c.toolName).join(";")}"`)
            .join("\n");
        return header + rows;
    }
    exportInteractiveHtmlView() {
        const metrics = this.getMetrics();
        const health = this.auditHealth();
        const viols = this.getViolationRows();
        return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>LUMI Tool Execution Guard Dashboard</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0f172a; color: #f8fafc; margin: 0; padding: 24px; }
    h1 { color: #38bdf8; font-size: 24px; margin-bottom: 8px; }
    .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin: 20px 0; }
    .card { background: #1e293b; border: 1px solid #334155; border-radius: 8px; padding: 16px; }
    .metric-val { font-size: 28px; font-weight: bold; color: #38bdf8; }
    table { width: 100%; border-collapse: collapse; margin-top: 16px; }
    th, td { text-align: left; padding: 10px; border-bottom: 1px solid #334155; }
    th { background: #1e293b; color: #94a3b8; }
  </style>
</head>
<body>
  <h1>🛡️ LUMI Tool Execution Segmenter & Loop Guardrail</h1>
  <p style="color: #94a3b8;">Batch Parallelism Scheduler & Infinite Loop Firewall (Phase 94 / ADR-046 / Target #85)</p>
  
  <div class="grid">
    <div class="card"><div>Plans Planned</div><div class="metric-val">${metrics.totalPlansPlanned}</div></div>
    <div class="card"><div>Segments Executed</div><div class="metric-val" style="color:#10b981;">${metrics.totalSegmentsExecuted}</div></div>
    <div class="card"><div>Parallel Batches</div><div class="metric-val" style="color:#a855f7;">${metrics.parallelBatchesCreated}</div></div>
    <div class="card"><div>Health Posture</div><div class="metric-val" style="color:${health.healthStatus === 'optimal' ? '#22c55e' : health.healthStatus === 'healthy' ? '#38bdf8' : '#eab308'};">${health.healthStatus.toUpperCase()}</div></div>
  </div>

  <h2>Active Violations Ledger</h2>
  <table>
    <thead><tr><th>Violation ID</th><th>Tool Name</th><th>Frame</th><th>Repetitions</th><th>Action Taken</th><th>Hash</th></tr></thead>
    <tbody>
      ${viols.map((v) => `<tr><td><code>${v.id}</code></td><td><b>${v.toolName}</b></td><td>#${v.frameIndex}</td><td>${v.repetitionCount}x</td><td><span style="color:${v.actionTaken === 'abort_turn' ? '#ef4444' : v.actionTaken === 'block_synthetic' ? '#eab308' : '#38bdf8'}">${v.actionTaken}</span></td><td><code>${v.argsHash.slice(0, 8)}</code></td></tr>`).join("")}
    </tbody>
  </table>
</body>
</html>`;
    }
    exportMarkdownReport() {
        const metrics = this.getMetrics();
        const health = this.auditHealth();
        const viols = this.getViolationRows();
        let md = `# LUMI Tool Execution Guardrail Report\n\n`;
        md += `**Health Status:** \`${health.healthStatus.toUpperCase()}\` | **Plans:** \`${metrics.totalPlansPlanned}\` | **Segments:** \`${metrics.totalSegmentsExecuted}\` | **Parallel Batches:** \`${metrics.parallelBatchesCreated}\` | **Violations:** \`${metrics.totalViolationsDetected}\`\n\n`;
        md += `## Violations Ledger (${viols.length})\n\n`;
        md += `| Violation ID | Tool Name | Frame | Repetitions | Action | Hash |\n`;
        md += `|---|---|---|---|---|---|\n`;
        for (const v of viols) {
            md += `| \`${v.id}\` | **${v.toolName}** | #${v.frameIndex} | ${v.repetitionCount}x | \`${v.actionTaken}\` | \`${v.argsHash.slice(0, 8)}\` |\n`;
        }
        return md;
    }
    exportCsvReport() {
        const header = "id,toolName,frameIndex,repetitionCount,actionTaken,argsHash,timestamp\n";
        const rows = Array.from(this.violations.values())
            .map((v) => {
            return `"${v.id}","${v.toolName}",${v.frameIndex},${v.repetitionCount},"${v.actionTaken}","${v.argsHash}",${v.timestamp}`;
        })
            .join("\n");
        return header + rows;
    }
    // ---------------------------------------------------------------------------
    // Snapshots & Clearing
    // ---------------------------------------------------------------------------
    exportSnapshot() {
        return {
            totalViolations: this.violationRecords.length,
            activeViolations: [...this.violationRecords],
            lastRepetitionHash: this.violationRecords.length > 0
                ? this.violationRecords[this.violationRecords.length - 1].argsHash
                : undefined,
            metrics: this.getMetrics(),
            config: this.getConfig(),
            timestamp: Date.now(),
        };
    }
    importSnapshot(snapshot) {
        if (snapshot.config)
            this.config = { ...snapshot.config };
        this.violationRecords.length = 0;
        this.violationRecords.push(...snapshot.activeViolations);
        this.violations.clear();
        for (const rec of snapshot.activeViolations) {
            const id = `viol-${rec.toolName}-${rec.frameIndex}-${rec.timestamp}`;
            this.violations.set(id, {
                id,
                frameIndex: rec.frameIndex,
                toolName: rec.toolName,
                argsHash: rec.argsHash,
                repetitionCount: rec.repetitionCount,
                actionTaken: rec.actionTaken,
                timestamp: rec.timestamp,
            });
        }
        this.latestSegments = [];
    }
    clear() {
        this.config = { ...DEFAULT_TOOL_EXECUTION_GUARD_CONFIG };
        this.violationRecords.length = 0;
        this.violations.clear();
        this.latestSegments = [];
        this.totalPlansPlanned = 0;
        this.totalSegmentsExecuted = 0;
        this.totalViolationsDetected = 0;
        this.parallelBatchesCreated = 0;
        this.sequentialBarriersEnforced = 0;
        this.blockedInvocations = 0;
        this.abortedTurns = 0;
        this.undoStack.length = 0;
        this.redoStack.length = 0;
    }
}
export { BroccoliExecutionGuardSubstrate as BroccoliToolExecutionGuardSubstrate };
