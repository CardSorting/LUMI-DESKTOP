/**
 * broccoli-preflight-substrate.ts
 *
 * In-memory zero-GC Broccolidb substrate maintaining pre-flight command security scan history,
 * active threat findings, security policy configurations, and circuit breaker metrics (Phase 113 / ADR-089 / Target #79).
 */
import { DEFAULT_PREFLIGHT_SECURITY_POLICY } from "../../../core/contracts/preflight-scanner.contracts.js";
export class BroccoliPreflightSubstrate {
    scans = new Map();
    scanHistory = [];
    policy = { ...DEFAULT_PREFLIGHT_SECURITY_POLICY };
    consecutiveFailures = 0;
    breakerTripped = false;
    totalScans = 0;
    totalBlocked = 0;
    totalWarned = 0;
    totalAllowed = 0;
    undoStack = [];
    redoStack = [];
    static MAX_UNDO_STACK = 50;
    // BroccoliDB Hybrid Persistence Tables
    dbKernel;
    scansTable;
    auditsTable;
    constructor(dbKernel) {
        if (dbKernel) {
            this.dbKernel = dbKernel;
            this.scansTable = dbKernel.getTable("preflight_scan_results");
            this.auditsTable = dbKernel.getTable("preflight_audits");
        }
    }
    // ---------------------------------------------------------------------------
    // Policy Management
    // ---------------------------------------------------------------------------
    getPolicy() {
        return { ...this.policy, blockedCategories: [...this.policy.blockedCategories] };
    }
    setPolicy(policy) {
        const prev = this.exportSnapshot();
        this.policy = {
            ...this.policy,
            ...policy,
            blockedCategories: policy.blockedCategories
                ? [...policy.blockedCategories]
                : [...this.policy.blockedCategories],
        };
        this.pushUndoRecord("policy_change", prev);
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
        if (this.undoStack.length > BroccoliPreflightSubstrate.MAX_UNDO_STACK) {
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
    // ---------------------------------------------------------------------------
    // Scan Storage & Recording
    // ---------------------------------------------------------------------------
    recordScan(result) {
        const prev = this.exportSnapshot();
        const scanId = result.scanId || `scan-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        const row = {
            scanId,
            command: result.command,
            verdict: result.verdict,
            exitCode: result.exitCode,
            policyDecision: result.policyDecision,
            findings: result.findings,
            scanDurationMs: result.scanDurationMs,
            timestamp: result.timestamp || Date.now(),
        };
        this.scans.set(scanId, row);
        this.scanHistory.push(result);
        this.totalScans++;
        if (result.verdict === "block") {
            this.totalBlocked++;
        }
        else if (result.verdict === "warn") {
            this.totalWarned++;
        }
        else {
            this.totalAllowed++;
        }
        if (this.scansTable) {
            this.scansTable.put(scanId, row);
        }
        this.pushUndoRecord("add_scan", prev);
    }
    getScan(id) {
        return this.scans.get(id);
    }
    listScans() {
        return Array.from(this.scans.values());
    }
    getScanHistory() {
        return [...this.scanHistory];
    }
    getRecentScans(limit = 10) {
        return this.scanHistory.slice(-limit);
    }
    removeScan(id) {
        const exists = this.scans.has(id);
        if (!exists)
            return false;
        const prev = this.exportSnapshot();
        this.scans.delete(id);
        if (this.scansTable) {
            this.scansTable.delete(id);
        }
        this.pushUndoRecord("clear", prev);
        return true;
    }
    // ---------------------------------------------------------------------------
    // Circuit Breaker Operations
    // ---------------------------------------------------------------------------
    recordScannerSuccess() {
        this.consecutiveFailures = 0;
        this.breakerTripped = false;
    }
    recordScannerFailure() {
        this.consecutiveFailures++;
        if (this.consecutiveFailures >= this.policy.circuitBreakerLimit) {
            this.breakerTripped = true;
        }
    }
    isCircuitBreakerTripped() {
        return this.breakerTripped;
    }
    resetCircuitBreaker() {
        this.consecutiveFailures = 0;
        this.breakerTripped = false;
    }
    // ---------------------------------------------------------------------------
    // SLA Health & Metrics Telemetry
    // ---------------------------------------------------------------------------
    auditHealth() {
        let healthStatus = "optimal";
        const recommendations = [];
        if (this.breakerTripped) {
            healthStatus = "critical";
            recommendations.push("Circuit breaker is TRIPPED. Reset circuit breaker or inspect scanner errors.");
        }
        else if (this.totalBlocked > 10) {
            healthStatus = "degraded";
            recommendations.push("High volume of blocked threats detected in executed commands.");
        }
        if (this.totalScans === 0) {
            healthStatus = "healthy";
            recommendations.push("Preflight security scanner initialized cleanly.");
        }
        return {
            totalScans: this.totalScans,
            totalBlocked: this.totalBlocked,
            totalWarned: this.totalWarned,
            totalAllowed: this.totalAllowed,
            breakerTripped: this.breakerTripped,
            healthStatus,
            recommendations,
        };
    }
    getMetrics() {
        return {
            totalScans: this.totalScans,
            totalAllowed: this.totalAllowed,
            totalBlocked: this.totalBlocked,
            totalWarned: this.totalWarned,
            circuitBreakerTripped: this.breakerTripped,
            consecutiveFailures: this.consecutiveFailures,
        };
    }
    getMetricsReport() {
        const blockRate = this.totalScans === 0
            ? 0
            : Number(((this.totalBlocked / this.totalScans) * 100).toFixed(1));
        const threatsByCategory = {};
        for (const scan of this.scans.values()) {
            for (const finding of scan.findings) {
                threatsByCategory[finding.category] = (threatsByCategory[finding.category] || 0) + 1;
            }
        }
        return {
            totalScans: this.totalScans,
            totalAllowed: this.totalAllowed,
            totalBlocked: this.totalBlocked,
            totalWarned: this.totalWarned,
            blockRatePercent: blockRate,
            threatsByCategory,
        };
    }
    // ---------------------------------------------------------------------------
    // Multi-Criteria Swimlanes
    // ---------------------------------------------------------------------------
    getGroupedScans(groupBy = "verdict", sortBy = "timestamp", direction = "desc") {
        const lanes = new Map();
        const all = Array.from(this.scans.values());
        for (const scan of all) {
            let key = "default";
            switch (groupBy) {
                case "verdict":
                    key = scan.verdict;
                    break;
                case "policyDecision":
                    key = scan.policyDecision;
                    break;
                case "severity": {
                    const maxSev = scan.findings.reduce((acc, f) => {
                        if (f.severity === "critical")
                            return "critical";
                        if (f.severity === "high" && acc !== "critical")
                            return "high";
                        if (f.severity === "medium" && !["critical", "high"].includes(acc))
                            return "medium";
                        return acc;
                    }, "none");
                    key = maxSev;
                    break;
                }
            }
            if (!lanes.has(key))
                lanes.set(key, []);
            lanes.get(key).push(scan);
        }
        const result = [];
        for (const [key, items] of lanes.entries()) {
            items.sort((a, b) => {
                let cmp = 0;
                if (sortBy === "timestamp")
                    cmp = b.timestamp - a.timestamp;
                else if (sortBy === "scanDurationMs")
                    cmp = b.scanDurationMs - a.scanDurationMs;
                else if (sortBy === "command")
                    cmp = b.command.localeCompare(a.command);
                return direction === "asc" ? -cmp : cmp;
            });
            result.push({
                key,
                title: key.toUpperCase(),
                count: items.length,
                scans: items,
            });
        }
        return result;
    }
    // ---------------------------------------------------------------------------
    // Natural Query DSL Search Engine
    // ---------------------------------------------------------------------------
    queryScansDsl(query) {
        const parsed = typeof query === "string" ? this.parseDslQuery(query) : query;
        const all = Array.from(this.scans.values());
        return all.filter((scan) => {
            if (parsed.verdict && scan.verdict !== parsed.verdict)
                return false;
            if (parsed.category && !scan.findings.some((f) => f.category === parsed.category))
                return false;
            if (parsed.textTerms && parsed.textTerms.length > 0) {
                const text = `${scan.scanId} ${scan.command} ${scan.findings.map((f) => f.description).join(" ")}`.toLowerCase();
                if (!parsed.textTerms.every((term) => text.includes(term.toLowerCase())))
                    return false;
            }
            return true;
        });
    }
    parseDslQuery(raw) {
        const tokens = raw.trim().split(/\s+/);
        const textTerms = [];
        let verdict;
        let category;
        for (const tok of tokens) {
            if (tok.startsWith("verdict:") || tok.startsWith("is:")) {
                verdict = tok.split(":")[1];
            }
            else if (tok.startsWith("cat:") || tok.startsWith("category:")) {
                category = tok.split(":")[1];
            }
            else if (tok.length > 0) {
                textTerms.push(tok);
            }
        }
        return {
            rawQuery: raw,
            verdict,
            category,
            textTerms: textTerms.length > 0 ? textTerms : undefined,
        };
    }
    // ---------------------------------------------------------------------------
    // Atomic Bulk Mutations
    // ---------------------------------------------------------------------------
    bulkPurgeScans(ids) {
        const prev = this.exportSnapshot();
        let modified = 0;
        for (const id of ids) {
            if (this.scans.has(id)) {
                this.scans.delete(id);
                if (this.scansTable)
                    this.scansTable.delete(id);
                modified++;
            }
        }
        this.pushUndoRecord("clear", prev);
        return {
            matchedCount: ids.length,
            modifiedCount: modified,
            affectedScanIds: ids,
        };
    }
    // ---------------------------------------------------------------------------
    // Multi-Format Exporters
    // ---------------------------------------------------------------------------
    exportInteractiveHtmlView() {
        const metrics = this.getMetrics();
        const health = this.auditHealth();
        const scans = this.listScans();
        return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>LUMI Preflight Security Threat Gate</title>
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
  <h1>🔍 LUMI Pre-Exec Threat Gate</h1>
  <p style="color: #94a3b8;">Deterministic Preflight Security & AST Supply-Chain Guard (Phase 113 / ADR-089)</p>
  
  <div class="grid">
    <div class="card"><div>Total Scanned</div><div class="metric-val">${metrics.totalScans}</div></div>
    <div class="card"><div>Threats Blocked</div><div class="metric-val" style="color:#f43f5e;">${metrics.totalBlocked}</div></div>
    <div class="card"><div>Warnings</div><div class="metric-val" style="color:#eab308;">${metrics.totalWarned}</div></div>
    <div class="card"><div>Health Posture</div><div class="metric-val" style="color:${health.healthStatus === 'optimal' ? '#22c55e' : '#eab308'};">${health.healthStatus.toUpperCase()}</div></div>
  </div>

  <h2>Scanned Commands Ledger</h2>
  <table>
    <thead><tr><th>Scan ID</th><th>Verdict</th><th>Command</th><th>Findings</th><th>Duration</th></tr></thead>
    <tbody>
      ${scans.map((s) => `<tr><td><code>${s.scanId}</code></td><td><b>${s.verdict.toUpperCase()}</b></td><td><code>${s.command}</code></td><td>${s.findings.length} findings</td><td>${s.scanDurationMs.toFixed(2)}ms</td></tr>`).join("")}
    </tbody>
  </table>
</body>
</html>`;
    }
    exportMarkdownReport() {
        const metrics = this.getMetrics();
        const health = this.auditHealth();
        const scans = this.listScans();
        let md = `# LUMI Preflight Threat Gate Report\n\n`;
        md += `**Health Status:** \`${health.healthStatus.toUpperCase()}\` | **Scanned:** \`${metrics.totalScans}\` | **Blocked:** \`${metrics.totalBlocked}\` | **Warned:** \`${metrics.totalWarned}\`\n\n`;
        md += `## Scanned Commands (${scans.length})\n\n`;
        md += `| Scan ID | Verdict | Command | Findings | Duration |\n`;
        md += `|---|---|---|---|---|\n`;
        for (const s of scans) {
            md += `| \`${s.scanId}\` | **${s.verdict.toUpperCase()}** | \`${s.command}\` | ${s.findings.length} | ${s.scanDurationMs.toFixed(2)}ms |\n`;
        }
        return md;
    }
    exportCsvReport() {
        const header = "scanId,verdict,policyDecision,command,findingsCount,durationMs,timestamp\n";
        const rows = Array.from(this.scans.values()).map((s) => {
            return `"${s.scanId}","${s.verdict}","${s.policyDecision}","${s.command.replace(/"/g, '""')}",${s.findings.length},${s.scanDurationMs},${s.timestamp}`;
        }).join("\n");
        return header + rows;
    }
    // ---------------------------------------------------------------------------
    // Snapshots & Clearing
    // ---------------------------------------------------------------------------
    exportSnapshot() {
        return {
            snapshotId: `snap-${Date.now()}`,
            timestamp: Date.now(),
            policy: this.getPolicy(),
            scanHistory: [...this.scanHistory],
            breakerTripped: this.breakerTripped,
            consecutiveFailures: this.consecutiveFailures,
        };
    }
    createSnapshot(snapshotId) {
        const snap = this.exportSnapshot();
        return { ...snap, snapshotId };
    }
    importSnapshot(snapshot) {
        this.policy = {
            ...snapshot.policy,
            blockedCategories: [...snapshot.policy.blockedCategories],
        };
        this.scanHistory.length = 0;
        this.scanHistory.push(...snapshot.scanHistory);
        this.breakerTripped = snapshot.breakerTripped;
        this.consecutiveFailures = snapshot.consecutiveFailures;
    }
    restoreSnapshot(snapshot) {
        this.importSnapshot(snapshot);
    }
    clear() {
        this.scans.clear();
        this.scanHistory.length = 0;
        this.consecutiveFailures = 0;
        this.breakerTripped = false;
        this.totalScans = 0;
        this.totalBlocked = 0;
        this.totalWarned = 0;
        this.totalAllowed = 0;
        this.policy = { ...DEFAULT_PREFLIGHT_SECURITY_POLICY };
        this.undoStack.length = 0;
        this.redoStack.length = 0;
    }
}
