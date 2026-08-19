/**
 * osv-scanner-supervisor.ts
 *
 * Master supervisor coordinating command pre-flight evaluation, OSV query caching,
 * malware advisory blocking, and fail-open fault tolerance (Phase 128 / ADR-104 / Target #81).
 */
import { performance } from "node:perf_hooks";
export class OsvScannerSupervisor {
    substrate;
    parser;
    customQueryFn;
    constructor(substrate, parser, customQueryFn) {
        this.substrate = substrate;
        this.parser = parser;
        this.customQueryFn = customQueryFn;
    }
    getSubstrate() {
        return this.substrate;
    }
    getParser() {
        return this.parser;
    }
    setQueryFunction(fn) {
        this.customQueryFn = fn;
    }
    configure(config) {
        this.substrate.setConfig(config);
    }
    getConfig() {
        return this.substrate.getConfig();
    }
    addCustomBlockedPackage(pkg) {
        this.substrate.addCustomBlockedPackage(pkg);
    }
    isCustomBlocked(pkg) {
        return this.substrate.isCustomBlocked(pkg);
    }
    clearCache() {
        this.substrate.clearCache();
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    getMetricsReport() {
        return this.substrate.getMetricsReport();
    }
    auditHealth() {
        return this.substrate.auditHealth();
    }
    /**
     * Scans a target package against the OSV advisory database or in-memory cache.
     */
    async scanPackage(pkg) {
        const tStart = performance.now();
        const config = this.substrate.getConfig();
        // 1. Check custom blocked packages
        if (this.substrate.isCustomBlocked(pkg)) {
            const result = {
                allowed: false,
                package: pkg,
                advisories: [
                    {
                        id: "MAL-CUSTOM-POLICY",
                        summary: `Package ${pkg.name} is blocked by custom organization policy`,
                        isMalware: true,
                    },
                ],
                cached: false,
                reason: `Blocked by custom organization policy: ${pkg.name}`,
                scanDurationMs: performance.now() - tStart,
            };
            this.substrate.recordScan(result);
            return result;
        }
        // 2. Check in-memory cache
        const cached = this.substrate.getCachedResult(pkg);
        if (cached) {
            return cached;
        }
        // 3. Query OSV API or custom handler
        try {
            let advisories = [];
            if (this.customQueryFn) {
                advisories = await this.customQueryFn(pkg);
            }
            else {
                // Query official OSV endpoint
                const controller = new AbortController();
                const timeout = setTimeout(() => controller.abort(), config.timeoutMs);
                try {
                    const body = {
                        package: { name: pkg.name, ecosystem: pkg.ecosystem },
                    };
                    if (pkg.version)
                        body.version = pkg.version;
                    const resp = await fetch(config.osvEndpoint, {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                            "User-Agent": "lumi-agent-osv-check/1.0",
                        },
                        body: JSON.stringify(body),
                        signal: controller.signal,
                    });
                    if (resp.ok) {
                        const data = (await resp.json());
                        advisories = this.parser.parseAdvisories(data.vulns || []);
                    }
                }
                finally {
                    clearTimeout(timeout);
                }
            }
            const malwareAdvisories = advisories.filter((a) => (config.blockMalwareOnly ? a.isMalware : true));
            const allowed = malwareAdvisories.length === 0;
            const result = {
                allowed,
                package: pkg,
                advisories: malwareAdvisories,
                cached: false,
                reason: !allowed
                    ? `BLOCKED: Package '${pkg.name}' (${pkg.ecosystem}) has known malware advisories: ${malwareAdvisories.map((a) => a.id).join(", ")}`
                    : undefined,
                scanDurationMs: performance.now() - tStart,
            };
            this.substrate.setCachedResult(pkg, result);
            this.substrate.recordScan(result);
            return result;
        }
        catch (err) {
            this.substrate.recordNetworkFailure();
            if (config.failOpen) {
                // Fail-open: allow execution on network/timeout errors without caching
                return {
                    allowed: true,
                    package: pkg,
                    advisories: [],
                    cached: false,
                    reason: `Fail-open allowed: query failed (${err instanceof Error ? err.message : String(err)})`,
                    scanDurationMs: performance.now() - tStart,
                };
            }
            return {
                allowed: false,
                package: pkg,
                advisories: [],
                cached: false,
                reason: `Scan failed in fail-closed mode: ${err instanceof Error ? err.message : String(err)}`,
                scanDurationMs: performance.now() - tStart,
            };
        }
    }
    /**
     * Pre-flight checks a command line string for malicious packages.
     */
    async checkCommand(command, args = []) {
        const ecosystem = this.parser.inferEcosystem(command);
        if (!ecosystem)
            return undefined;
        const pkg = this.parser.parsePackageFromArgs(args, ecosystem);
        if (!pkg)
            return undefined;
        return this.scanPackage(pkg);
    }
    getGroupedScans(groupBy, sortBy, direction) {
        return this.substrate.getGroupedScans(groupBy, sortBy, direction);
    }
    queryDsl(query) {
        return this.substrate.queryScansDsl(query);
    }
    bulkPurge(ids) {
        return this.substrate.bulkPurgeScans(ids);
    }
    undo() {
        return this.substrate.undo();
    }
    redo() {
        return this.substrate.redo();
    }
    exportHtml() {
        return this.substrate.exportInteractiveHtmlView();
    }
    exportMarkdown() {
        return this.substrate.exportMarkdownReport();
    }
    exportCsv() {
        return this.substrate.exportCsvReport();
    }
}
