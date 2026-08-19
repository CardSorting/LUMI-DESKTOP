/**
 * broccoli-osv-substrate.ts
 *
 * In-memory zero-GC Broccolidb substrate storing OSV malware advisory cache,
 * custom blocked packages, scan audit trails, and telemetry metrics (Phase 128 / ADR-104 / Target #81).
 */
import { DEFAULT_OSV_SCANNER_CONFIG } from "../../../core/contracts/osv-scanner.contracts.js";
export class BroccoliOsvSubstrate {
    config = { ...DEFAULT_OSV_SCANNER_CONFIG };
    cache = new Map();
    customBlocked = new Map();
    scans = new Map();
    audits = new Map();
    metrics = {
        totalScans: 0,
        cacheHits: 0,
        malwareBlocked: 0,
        cleanAllowed: 0,
        networkFailures: 0,
    };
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
            this.scansTable = dbKernel.getTable("osv_scan_results");
            this.auditsTable = dbKernel.getTable("osv_audits");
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
        if (this.undoStack.length > BroccoliOsvSubstrate.MAX_UNDO_STACK) {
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
            nextSnapshot: record.nextSnapshot,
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
    // Cache Management
    // ---------------------------------------------------------------------------
    makeCacheKey(pkg) {
        return `${pkg.ecosystem}:${pkg.name}:${pkg.version || "*"}`;
    }
    getCachedResult(pkg, now = Date.now()) {
        const key = this.makeCacheKey(pkg);
        const entry = this.cache.get(key);
        if (!entry)
            return undefined;
        if (now >= entry.expiresAt) {
            this.cache.delete(key);
            return undefined;
        }
        this.metrics.cacheHits++;
        return { ...entry.result, cached: true };
    }
    setCachedResult(pkg, result, now = Date.now()) {
        this.pruneExpired(now);
        if (this.cache.size >= this.config.maxCacheEntries) {
            const firstKey = this.cache.keys().next().value;
            if (firstKey)
                this.cache.delete(firstKey);
        }
        const key = this.makeCacheKey(pkg);
        this.cache.set(key, {
            key,
            result: { ...result },
            expiresAt: now + this.config.cacheTtlMs,
        });
    }
    pruneExpired(now = Date.now()) {
        for (const [key, entry] of this.cache.entries()) {
            if (now >= entry.expiresAt) {
                this.cache.delete(key);
            }
        }
    }
    clearCache() {
        this.cache.clear();
    }
    // ---------------------------------------------------------------------------
    // Custom Blocked Packages
    // ---------------------------------------------------------------------------
    addCustomBlockedPackage(pkg) {
        const prev = this.exportSnapshot();
        const key = this.makeCacheKey(pkg);
        this.customBlocked.set(key, { ...pkg });
        this.pushUndoRecord("block_package", prev);
    }
    isCustomBlocked(pkg) {
        const key = this.makeCacheKey(pkg);
        const wildcardKey = `${pkg.ecosystem}:${pkg.name}:*`;
        return this.customBlocked.has(key) || this.customBlocked.has(wildcardKey);
    }
    getCustomBlockedPackages() {
        return Array.from(this.customBlocked.values()).map((p) => ({ ...p }));
    }
    // ---------------------------------------------------------------------------
    // Scan Storage & Metrics
    // ---------------------------------------------------------------------------
    recordScan(result) {
        const prev = this.exportSnapshot();
        const scanId = result.scanId || `osv-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        const pkg = result.package;
        const ecosystem = pkg ? pkg.ecosystem : result.ecosystem;
        const packageName = pkg ? pkg.name : result.packageName;
        const version = pkg ? pkg.version : result.version;
        const row = {
            scanId,
            ecosystem,
            packageName,
            version,
            allowed: result.allowed,
            cached: result.cached,
            advisories: result.advisories,
            reason: result.reason,
            scanDurationMs: result.scanDurationMs,
            timestamp: result.timestamp || Date.now(),
        };
        this.scans.set(scanId, row);
        this.metrics.totalScans++;
        if (!result.allowed) {
            this.metrics.malwareBlocked++;
        }
        else {
            this.metrics.cleanAllowed++;
        }
        if (this.scansTable) {
            this.scansTable.put(scanId, row);
        }
        const auditRow = {
            auditId: `osv-audit-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            timestamp: Date.now(),
            totalScans: this.metrics.totalScans,
            cacheHits: this.metrics.cacheHits,
            malwareBlocked: this.metrics.malwareBlocked,
            cleanAllowed: this.metrics.cleanAllowed,
            healthStatus: !result.allowed ? "critical" : "optimal",
            targetPackage: packageName,
            ecosystem,
            action: result.allowed ? "ALLOWED" : "BLOCKED",
            details: result.reason || `Scan completed: ${result.advisories.length} advisories`,
        };
        this.audits.set(auditRow.auditId, auditRow);
        if (this.auditsTable) {
            this.auditsTable.put(auditRow.auditId, auditRow);
        }
        this.pushUndoRecord("add_scan", prev);
    }
    recordNetworkFailure() {
        this.metrics.networkFailures++;
    }
    getScan(id) {
        return this.scans.get(id);
    }
    listScans() {
        return Array.from(this.scans.values());
    }
    getScanResults() {
        return Array.from(this.scans.values());
    }
    listAudits() {
        return Array.from(this.audits.values());
    }
    getAudits() {
        return Array.from(this.audits.values());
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
    // SLA Health & Metrics Telemetry
    // ---------------------------------------------------------------------------
    auditHealth() {
        let healthStatus = "optimal";
        const recommendations = [];
        const hitRate = this.metrics.totalScans === 0
            ? 0
            : Number(((this.metrics.cacheHits / this.metrics.totalScans) * 100).toFixed(1));
        if (this.metrics.malwareBlocked > 5) {
            healthStatus = "degraded";
            recommendations.push("Multiple malicious packages intercepted in workspace install commands.");
        }
        if (this.metrics.networkFailures > 10) {
            healthStatus = "critical";
            recommendations.push("High network failure rate when querying OSV API.");
        }
        if (this.metrics.totalScans === 0) {
            healthStatus = "healthy";
            recommendations.push("OSV vulnerability scanner initialized cleanly.");
        }
        const score = healthStatus === "optimal" ? 100 : healthStatus === "healthy" ? 95 : healthStatus === "degraded" ? 75 : 40;
        return {
            ...this.metrics,
            cacheHitRatePercent: hitRate,
            cacheHitRate: hitRate / 100,
            healthStatus,
            status: healthStatus,
            score,
            recommendations,
        };
    }
    getMetrics() {
        return { ...this.metrics };
    }
    getMetricsReport() {
        const hitRate = this.metrics.totalScans === 0
            ? 0
            : Number(((this.metrics.cacheHits / this.metrics.totalScans) * 100).toFixed(1));
        const scansByEcosystem = {};
        for (const scan of this.scans.values()) {
            scansByEcosystem[scan.ecosystem] = (scansByEcosystem[scan.ecosystem] || 0) + 1;
        }
        return {
            ...this.metrics,
            cacheHitRatePercent: hitRate,
            cacheHitRate: hitRate / 100,
            scansByEcosystem,
        };
    }
    // ---------------------------------------------------------------------------
    // Multi-Criteria Swimlanes
    // ---------------------------------------------------------------------------
    getGroupedScans(groupBy = "ecosystem", sortBy = "timestamp", direction = "desc") {
        const lanes = new Map();
        const all = Array.from(this.scans.values());
        for (const scan of all) {
            let key = "default";
            switch (groupBy) {
                case "ecosystem":
                    key = scan.ecosystem;
                    break;
                case "allowedStatus":
                case "verdict":
                    key = scan.allowed ? "allowed" : "blocked";
                    break;
                case "isMalware":
                    key = scan.advisories.some((a) => a.isMalware) ? "malware" : "clean";
                    break;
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
                else if (sortBy === "packageName")
                    cmp = b.packageName.localeCompare(a.packageName);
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
            if (parsed.ecosystem && scan.ecosystem.toLowerCase() !== parsed.ecosystem.toLowerCase())
                return false;
            if (parsed.allowed !== undefined && scan.allowed !== parsed.allowed)
                return false;
            if (parsed.hasMalware !== undefined) {
                const isMalware = scan.advisories.some((a) => a.isMalware);
                if (isMalware !== parsed.hasMalware)
                    return false;
            }
            if (parsed.textTerms && parsed.textTerms.length > 0) {
                const text = `${scan.scanId} ${scan.packageName} ${scan.ecosystem} ${scan.reason || ""}`.toLowerCase();
                if (!parsed.textTerms.every((term) => text.includes(term.toLowerCase())))
                    return false;
            }
            return true;
        });
    }
    parseDslQuery(raw) {
        const tokens = raw.trim().split(/\s+/);
        const textTerms = [];
        let ecosystem;
        let allowed;
        let hasMalware;
        for (const tok of tokens) {
            if (tok.startsWith("eco:") || tok.startsWith("ecosystem:")) {
                ecosystem = tok.split(":")[1];
            }
            else if (tok === "is:blocked" || tok === "status:blocked") {
                allowed = false;
            }
            else if (tok === "is:allowed" || tok === "status:allowed") {
                allowed = true;
            }
            else if (tok === "is:malware") {
                hasMalware = true;
            }
            else if (tok.length > 0) {
                textTerms.push(tok);
            }
        }
        return {
            rawQuery: raw,
            ecosystem,
            allowed,
            hasMalware,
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
            affectedCount: modified,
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
  <title>LUMI OSV Vulnerability Scanner</title>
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
  <h1>🛡️ LUMI OSV Malware Scanner</h1>
  <p style="color: #94a3b8;">Deterministic Package Advisory Firewall (Phase 128 / ADR-104)</p>
  
  <div class="grid">
    <div class="card"><div>Total Scanned</div><div class="metric-val">${metrics.totalScans}</div></div>
    <div class="card"><div>Malware Blocked</div><div class="metric-val" style="color:#f43f5e;">${metrics.malwareBlocked}</div></div>
    <div class="card"><div>Cache Hits</div><div class="metric-val" style="color:#10b981;">${metrics.cacheHits}</div></div>
    <div class="card"><div>Health Posture</div><div class="metric-val" style="color:${health.healthStatus === 'optimal' ? '#22c55e' : '#eab308'};">${health.healthStatus.toUpperCase()}</div></div>
  </div>

  <h2>Scanned Packages Ledger</h2>
  <table>
    <thead><tr><th>Scan ID</th><th>Ecosystem</th><th>Package</th><th>Allowed</th><th>Advisories</th><th>Duration</th></tr></thead>
    <tbody>
      ${scans.map((s) => `<tr><td><code>${s.scanId}</code></td><td>${s.ecosystem}</td><td><b>${s.packageName}</b></td><td>${s.allowed ? "YES" : "NO"}</td><td>${s.advisories.length}</td><td>${s.scanDurationMs.toFixed(2)}ms</td></tr>`).join("")}
    </tbody>
  </table>
</body>
</html>`;
    }
    exportMarkdownReport() {
        const metrics = this.getMetrics();
        const health = this.auditHealth();
        const scans = this.listScans();
        let md = `# LUMI OSV Scanner Report\n\n`;
        md += `**Health Status:** \`${health.healthStatus.toUpperCase()}\` | **Scanned:** \`${metrics.totalScans}\` | **Malware Blocked:** \`${metrics.malwareBlocked}\` | **Cache Hits:** \`${metrics.cacheHits}\`\n\n`;
        md += `## Package Scans (${scans.length})\n\n`;
        md += `| Scan ID | Ecosystem | Package | Allowed | Advisories | Duration |\n`;
        md += `|---|---|---|---|---|---|\n`;
        for (const s of scans) {
            md += `| \`${s.scanId}\` | ${s.ecosystem} | **${s.packageName}** | ${s.allowed ? "YES" : "NO"} | ${s.advisories.length} | ${s.scanDurationMs.toFixed(2)}ms |\n`;
        }
        return md;
    }
    exportCsvReport() {
        const header = "scanId,ecosystem,packageName,allowed,cached,advisoriesCount,durationMs,timestamp\n";
        const rows = Array.from(this.scans.values()).map((s) => {
            return `"${s.scanId}","${s.ecosystem}","${s.packageName}",${s.allowed},${s.cached},${s.advisories.length},${s.scanDurationMs},${s.timestamp}`;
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
            cacheEntries: Array.from(this.cache.values()).map((e) => ({
                ...e,
                result: { ...e.result },
            })),
            customBlockedPackages: this.getCustomBlockedPackages(),
            scans: Array.from(this.scans.values()),
        };
    }
    createSnapshot(snapshotId) {
        const snap = this.exportSnapshot();
        return { ...snap, snapshotId };
    }
    importSnapshot(snapshot) {
        this.config = { ...snapshot.config };
        this.metrics = { ...snapshot.metrics };
        this.cache.clear();
        for (const entry of snapshot.cacheEntries) {
            this.cache.set(entry.key, {
                ...entry,
                result: { ...entry.result },
            });
        }
        this.customBlocked.clear();
        for (const pkg of snapshot.customBlockedPackages) {
            const key = this.makeCacheKey(pkg);
            this.customBlocked.set(key, { ...pkg });
        }
        this.scans.clear();
        if (snapshot.scans) {
            for (const s of snapshot.scans) {
                this.scans.set(s.scanId, { ...s });
            }
        }
    }
    restoreSnapshot(snapshot) {
        this.importSnapshot(snapshot);
    }
    clear() {
        this.config = { ...DEFAULT_OSV_SCANNER_CONFIG };
        this.metrics = {
            totalScans: 0,
            cacheHits: 0,
            malwareBlocked: 0,
            cleanAllowed: 0,
            networkFailures: 0,
        };
        this.cache.clear();
        this.customBlocked.clear();
        this.scans.clear();
        this.undoStack.length = 0;
        this.redoStack.length = 0;
    }
}
