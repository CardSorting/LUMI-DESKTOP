/**
 * broccoli-subdir-hints-substrate.ts
 *
 * In-memory zero-GC Broccolidb repository storing discovered hints, loaded directory sets,
 * SHA-256 digest sets, virtual hint files, and telemetry metrics (Phase 129 / ADR-105 / Target #84).
 */
import { DEFAULT_SUBDIRECTORY_HINTS_CONFIG } from "../../../core/contracts/subdirectory-hints.contracts.js";
export class BroccoliSubdirHintsSubstrate {
    config = { ...DEFAULT_SUBDIRECTORY_HINTS_CONFIG };
    loadedDirectories = new Set();
    loadedDigests = new Set();
    discoveredHints = new Map();
    virtualHints = new Map();
    metrics = {
        totalToolChecks: 0,
        pathsEvaluated: 0,
        hintsDiscovered: 0,
        duplicatesSkipped: 0,
        bytesInjected: 0,
    };
    undoStack = [];
    redoStack = [];
    static MAX_UNDO_STACK = 50;
    // Hybrid BroccoliDB Persistence Tables
    dbKernel;
    hintsTable;
    auditsTable;
    constructor(dbKernel) {
        if (dbKernel) {
            this.dbKernel = dbKernel;
            this.hintsTable = dbKernel.getTable("subdir_hints");
            this.auditsTable = dbKernel.getTable("subdir_hint_audits");
        }
    }
    // ---------------------------------------------------------------------------
    // Configuration
    // ---------------------------------------------------------------------------
    setConfig(config) {
        const prev = this.exportSnapshot();
        this.config = { ...this.config, ...config };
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
        if (this.undoStack.length > BroccoliSubdirHintsSubstrate.MAX_UNDO_STACK) {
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
    // Loaded Directories & Digests
    // ---------------------------------------------------------------------------
    hasDirectory(dirPath) {
        return this.loadedDirectories.has(dirPath);
    }
    isDirectoryLoaded(dirPath) {
        return this.loadedDirectories.has(dirPath);
    }
    addLoadedDirectory(dirPath) {
        this.loadedDirectories.add(dirPath);
    }
    markDirectoryLoaded(dirPath) {
        this.loadedDirectories.add(dirPath);
    }
    getLoadedDirectories() {
        return Array.from(this.loadedDirectories);
    }
    hasDigest(digest) {
        return this.loadedDigests.has(digest);
    }
    isDigestLoaded(digest) {
        return this.loadedDigests.has(digest);
    }
    markDigestLoaded(digest) {
        this.loadedDigests.add(digest);
    }
    // ---------------------------------------------------------------------------
    // Discovered Hints Management
    // ---------------------------------------------------------------------------
    addDiscoveredHint(hint) {
        const prev = this.exportSnapshot();
        const key = `${hint.directoryPath}:${hint.filename}`;
        this.discoveredHints.set(key, { ...hint });
        this.loadedDigests.add(hint.contentDigest);
        this.metrics = {
            ...this.metrics,
            hintsDiscovered: this.metrics.hintsDiscovered + 1,
            bytesInjected: this.metrics.bytesInjected + hint.charCount,
        };
        if (this.hintsTable) {
            this.hintsTable.put(key, {
                hintKey: key,
                directoryPath: hint.directoryPath,
                relativeDirectory: hint.relativeDirectory,
                filename: hint.filename,
                contentPreview: hint.content.slice(0, 100),
                contentDigest: hint.contentDigest,
                charCount: hint.charCount,
                discoveredAt: hint.discoveredAt,
            });
        }
        this.pushUndoRecord("add_hint", prev);
    }
    getDiscoveredHints() {
        return Array.from(this.discoveredHints.values()).map((h) => ({ ...h }));
    }
    // ---------------------------------------------------------------------------
    // Virtual Hints Management
    // ---------------------------------------------------------------------------
    registerVirtualHint(directoryPath, filename, content) {
        const prev = this.exportSnapshot();
        const key = `${directoryPath}:${filename}`;
        this.virtualHints.set(key, { directoryPath, filename, content });
        this.pushUndoRecord("add_virtual_hint", prev);
    }
    getVirtualHint(directoryPath, filename) {
        const key = `${directoryPath}:${filename}`;
        return this.virtualHints.get(key);
    }
    getVirtualHints() {
        return Array.from(this.virtualHints.values()).map((v) => ({ ...v }));
    }
    getVirtualHintsForDirectory(directoryPath) {
        const results = [];
        for (const [key, v] of this.virtualHints.entries()) {
            if (key.startsWith(`${directoryPath}:`)) {
                results.push({ filename: v.filename, content: v.content });
            }
        }
        return results;
    }
    // ---------------------------------------------------------------------------
    // Telemetry & Metrics
    // ---------------------------------------------------------------------------
    recordCheck(pathsCount) {
        this.metrics = {
            ...this.metrics,
            totalToolChecks: this.metrics.totalToolChecks + 1,
            pathsEvaluated: this.metrics.pathsEvaluated + pathsCount,
        };
    }
    recordDuplicateSkipped() {
        this.metrics = {
            ...this.metrics,
            duplicatesSkipped: this.metrics.duplicatesSkipped + 1,
        };
    }
    getMetrics() {
        return { ...this.metrics };
    }
    getMetricsReport() {
        const hintsByFilename = {};
        const hintsByDirectory = {};
        for (const h of this.discoveredHints.values()) {
            hintsByFilename[h.filename] = (hintsByFilename[h.filename] || 0) + 1;
            hintsByDirectory[h.relativeDirectory || "."] = (hintsByDirectory[h.relativeDirectory || "."] || 0) + 1;
        }
        return {
            ...this.getMetrics(),
            hintsByFilename,
            hintsByDirectory,
        };
    }
    auditHealth() {
        const totalHints = this.discoveredHints.size;
        const totalBytes = this.metrics.bytesInjected;
        const maxChars = this.config.maxHintChars;
        const utilPercent = maxChars > 0 ? Number(((totalBytes / maxChars) * 100).toFixed(1)) : 0;
        let healthStatus = "optimal";
        const recommendations = [];
        if (utilPercent > 90) {
            healthStatus = "critical";
            recommendations.push("Subdirectory hint byte budget almost exhausted (> 90%). Increase maxHintChars.");
        }
        else if (utilPercent > 70) {
            healthStatus = "degraded";
            recommendations.push("High hint budget utilization (> 70%).");
        }
        if (this.metrics.duplicatesSkipped > 100) {
            recommendations.push("High deduplication rate indicates repeated access to known directory trees.");
        }
        return {
            totalHints,
            totalLoadedDirectories: this.loadedDirectories.size,
            totalVirtualHints: this.virtualHints.size,
            totalBytesInjected: totalBytes,
            maxCharsAllowed: maxChars,
            budgetUtilizationPercent: utilPercent,
            healthStatus,
            recommendations,
        };
    }
    // ---------------------------------------------------------------------------
    // Multi-Criteria Swimlanes
    // ---------------------------------------------------------------------------
    getGroupedHints(groupBy = "directory", sortBy = "filename", direction = "asc") {
        const lanes = new Map();
        const allRows = Array.from(this.discoveredHints.values()).map((h) => ({
            hintKey: `${h.directoryPath}:${h.filename}`,
            directoryPath: h.directoryPath,
            relativeDirectory: h.relativeDirectory,
            filename: h.filename,
            contentPreview: h.content.slice(0, 100),
            contentDigest: h.contentDigest,
            charCount: h.charCount,
            discoveredAt: h.discoveredAt,
        }));
        for (const hint of allRows) {
            let key = "default";
            if (groupBy === "directory")
                key = hint.relativeDirectory || ".";
            else if (groupBy === "filename")
                key = hint.filename;
            if (!lanes.has(key))
                lanes.set(key, []);
            lanes.get(key).push(hint);
        }
        const result = [];
        for (const [key, items] of lanes.entries()) {
            items.sort((a, b) => {
                let cmp = 0;
                if (sortBy === "filename")
                    cmp = a.filename.localeCompare(b.filename);
                else if (sortBy === "charCount")
                    cmp = a.charCount - b.charCount;
                else if (sortBy === "discoveredAt")
                    cmp = a.discoveredAt - b.discoveredAt;
                return direction === "asc" ? cmp : -cmp;
            });
            result.push({
                key,
                title: key.toUpperCase(),
                count: items.length,
                hints: items,
            });
        }
        return result;
    }
    // ---------------------------------------------------------------------------
    // Natural Query DSL Search Engine
    // ---------------------------------------------------------------------------
    queryHintsDsl(query) {
        const parsed = typeof query === "string" ? this.parseDslQuery(query) : query;
        const allRows = Array.from(this.discoveredHints.values()).map((h) => ({
            hintKey: `${h.directoryPath}:${h.filename}`,
            directoryPath: h.directoryPath,
            relativeDirectory: h.relativeDirectory,
            filename: h.filename,
            contentPreview: h.content.slice(0, 100),
            contentDigest: h.contentDigest,
            charCount: h.charCount,
            discoveredAt: h.discoveredAt,
        }));
        return allRows.filter((hint) => {
            if (parsed.directory && !hint.directoryPath.toLowerCase().includes(parsed.directory.toLowerCase()) && !hint.relativeDirectory.toLowerCase().includes(parsed.directory.toLowerCase()))
                return false;
            if (parsed.filename && !hint.filename.toLowerCase().includes(parsed.filename.toLowerCase()))
                return false;
            if (parsed.minChars !== undefined && hint.charCount < parsed.minChars)
                return false;
            if (parsed.maxChars !== undefined && hint.charCount > parsed.maxChars)
                return false;
            if (parsed.textTerms && parsed.textTerms.length > 0) {
                const text = `${hint.directoryPath} ${hint.relativeDirectory} ${hint.filename} ${hint.contentPreview}`.toLowerCase();
                if (!parsed.textTerms.every((term) => text.includes(term.toLowerCase())))
                    return false;
            }
            return true;
        });
    }
    parseDslQuery(raw) {
        const tokens = raw.trim().split(/\s+/);
        const textTerms = [];
        let directory;
        let filename;
        let minChars;
        let maxChars;
        for (const tok of tokens) {
            if (tok.startsWith("dir:") || tok.startsWith("directory:")) {
                directory = tok.split(":")[1];
            }
            else if (tok.startsWith("file:") || tok.startsWith("filename:")) {
                filename = tok.split(":")[1];
            }
            else if (tok.startsWith("minChars:")) {
                minChars = parseInt(tok.split(":")[1], 10);
            }
            else if (tok.startsWith("maxChars:")) {
                maxChars = parseInt(tok.split(":")[1], 10);
            }
            else if (tok.length > 0) {
                textTerms.push(tok);
            }
        }
        return {
            rawQuery: raw,
            directory,
            filename,
            minChars,
            maxChars,
            textTerms: textTerms.length > 0 ? textTerms : undefined,
        };
    }
    // ---------------------------------------------------------------------------
    // Atomic Bulk Mutations
    // ---------------------------------------------------------------------------
    bulkPurgeHints(hintKeys) {
        const prev = this.exportSnapshot();
        let modified = 0;
        for (const key of hintKeys) {
            if (this.discoveredHints.has(key)) {
                const hint = this.discoveredHints.get(key);
                this.discoveredHints.delete(key);
                this.loadedDigests.delete(hint.contentDigest);
                if (this.hintsTable)
                    this.hintsTable.delete(key);
                modified++;
            }
        }
        this.pushUndoRecord("clear", prev);
        return {
            matchedCount: hintKeys.length,
            modifiedCount: modified,
            affectedHintKeys: hintKeys,
        };
    }
    // ---------------------------------------------------------------------------
    // Multi-Format Exporters
    // ---------------------------------------------------------------------------
    exportInteractiveHtmlView() {
        const metrics = this.getMetrics();
        const health = this.auditHealth();
        const hints = this.getDiscoveredHints();
        return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>LUMI Subdirectory Hints Dashboard</title>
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
  <h1>📁 LUMI Subdirectory Context Hints</h1>
  <p style="color: #94a3b8;">Hierarchical Workspace Rules & Dynamic Instructions (Phase 129 / ADR-105)</p>
  
  <div class="grid">
    <div class="card"><div>Discovered Hints</div><div class="metric-val">${health.totalHints}</div></div>
    <div class="card"><div>Loaded Directories</div><div class="metric-val" style="color:#10b981;">${health.totalLoadedDirectories}</div></div>
    <div class="card"><div>Injected Bytes</div><div class="metric-val" style="color:#a855f7;">${metrics.bytesInjected} B</div></div>
    <div class="card"><div>Health Posture</div><div class="metric-val" style="color:${health.healthStatus === 'optimal' ? '#22c55e' : '#eab308'};">${health.healthStatus.toUpperCase()}</div></div>
  </div>

  <h2>Discovered Rule Ledger</h2>
  <table>
    <thead><tr><th>Filename</th><th>Directory</th><th>Chars</th><th>Digest</th></tr></thead>
    <tbody>
      ${hints.map((h) => `<tr><td><code>${h.filename}</code></td><td>${h.relativeDirectory || '.'}</td><td>${h.charCount}</td><td><code>${h.contentDigest.slice(0, 10)}...</code></td></tr>`).join("")}
    </tbody>
  </table>
</body>
</html>`;
    }
    exportMarkdownReport() {
        const metrics = this.getMetrics();
        const health = this.auditHealth();
        const hints = this.getDiscoveredHints();
        let md = `# LUMI Subdirectory Hints Report\n\n`;
        md += `**Health Status:** \`${health.healthStatus.toUpperCase()}\` | **Total Hints:** \`${health.totalHints}\` | **Loaded Dirs:** \`${health.totalLoadedDirectories}\` | **Bytes Injected:** \`${metrics.bytesInjected} B\`\n\n`;
        md += `## Discovered Rules Ledger (${hints.length})\n\n`;
        md += `| Filename | Directory | Chars | Digest |\n`;
        md += `|---|---|---|---|\n`;
        for (const h of hints) {
            md += `| \`${h.filename}\` | \`${h.relativeDirectory || "."}\` | ${h.charCount} | \`${h.contentDigest.slice(0, 12)}\` |\n`;
        }
        return md;
    }
    exportCsvReport() {
        const header = "filename,relativeDirectory,directoryPath,charCount,contentDigest\n";
        const rows = Array.from(this.discoveredHints.values()).map((h) => {
            return `"${h.filename}","${h.relativeDirectory || '.'}","${h.directoryPath}",${h.charCount},"${h.contentDigest}"`;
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
            config: this.getConfig(),
            metrics: this.getMetrics(),
            loadedDirectories: Array.from(this.loadedDirectories),
            loadedDigests: Array.from(this.loadedDigests),
            discoveredHints: this.getDiscoveredHints(),
            virtualHints: Array.from(this.virtualHints.values()).map((v) => ({ ...v })),
        };
    }
    importSnapshot(snapshot) {
        if (snapshot.config)
            this.config = { ...snapshot.config };
        if (snapshot.metrics)
            this.metrics = { ...snapshot.metrics };
        this.loadedDirectories.clear();
        for (const d of snapshot.loadedDirectories)
            this.loadedDirectories.add(d);
        this.loadedDigests.clear();
        for (const dig of snapshot.loadedDigests)
            this.loadedDigests.add(dig);
        this.discoveredHints.clear();
        for (const hint of snapshot.discoveredHints) {
            this.discoveredHints.set(`${hint.directoryPath}:${hint.filename}`, hint);
        }
        this.virtualHints.clear();
        for (const v of snapshot.virtualHints) {
            this.virtualHints.set(`${v.directoryPath}:${v.filename}`, v);
        }
    }
    createSnapshot(snapshotId) {
        return {
            ...this.exportSnapshot(),
            snapshotId,
        };
    }
    restoreSnapshot(snapshot) {
        this.importSnapshot(snapshot);
    }
    clear() {
        this.config = { ...DEFAULT_SUBDIRECTORY_HINTS_CONFIG };
        this.loadedDirectories.clear();
        this.loadedDigests.clear();
        this.discoveredHints.clear();
        this.virtualHints.clear();
        this.metrics = {
            totalToolChecks: 0,
            pathsEvaluated: 0,
            hintsDiscovered: 0,
            duplicatesSkipped: 0,
            bytesInjected: 0,
        };
        this.undoStack.length = 0;
        this.redoStack.length = 0;
    }
}
