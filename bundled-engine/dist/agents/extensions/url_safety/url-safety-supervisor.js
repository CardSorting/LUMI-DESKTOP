/**
 * url-safety-supervisor.ts
 *
 * Master supervisor coordinating SSRF firewall checks, URL normalization,
 * in-memory telemetry, custom security rules, SLA health audits, and multi-format exporters
 * (Phase 118 / ADR-094 / Target #87).
 */
export class UrlSafetySupervisor {
    substrate;
    urlSafety;
    constructor(substrate, urlSafety, config) {
        this.substrate = substrate;
        this.urlSafety = urlSafety;
        if (config) {
            this.substrate.updateConfig(config);
        }
    }
    /**
     * Evaluates URL safety, records the result in substrate, and returns verdict.
     */
    checkUrl(url, overrides) {
        const baseConfig = this.substrate.getConfig();
        const mergedConfig = {
            ...baseConfig,
            ...overrides,
            customBlockedHosts: [
                ...baseConfig.customBlockedHosts,
                ...(overrides?.customBlockedHosts ?? []),
            ],
            customAllowedHosts: [
                ...baseConfig.customAllowedHosts,
                ...(overrides?.customAllowedHosts ?? []),
            ],
        };
        const result = this.urlSafety.checkUrlSafety(url, mergedConfig);
        this.substrate.recordCheck(result);
        return result;
    }
    normalizeUrl(url) {
        return this.urlSafety.normalizeUrl(url);
    }
    classifyIp(ip) {
        return this.urlSafety.classifyIp(ip);
    }
    parseAlternativeIp(host) {
        return this.urlSafety.parseAlternativeIp(host);
    }
    addCustomBlockedHost(host) {
        this.substrate.addCustomBlockedHost(host);
    }
    addCustomAllowedHost(host) {
        this.substrate.addCustomAllowedHost(host);
    }
    isCustomBlocked(host) {
        return this.substrate.isCustomBlocked(host);
    }
    isCustomAllowed(host) {
        return this.substrate.isCustomAllowed(host);
    }
    getBlockedLedger() {
        return this.substrate.getBlockedLedger();
    }
    getRecentChecks(limit) {
        return this.substrate.getRecentChecks(limit);
    }
    getAllChecks() {
        return this.substrate.getAllChecks();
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
    getGroupedChecks(groupBy, sortBy, sortDirection) {
        return this.substrate.getGroupedChecks(groupBy, sortBy, sortDirection);
    }
    queryChecksDsl(dslQuery) {
        return this.substrate.queryChecksDsl(dslQuery);
    }
    bulkPurgeChecks(checkIds) {
        return this.substrate.bulkPurgeChecks(checkIds);
    }
    undo() {
        return this.substrate.undo();
    }
    redo() {
        return this.substrate.redo();
    }
    setConfig(config) {
        return this.substrate.updateConfig(config);
    }
    getConfig() {
        return this.substrate.getConfig();
    }
    formatCheckResult(result) {
        return this.urlSafety.formatCheckResult(result);
    }
    formatUrlSafetyMetrics(metrics) {
        return this.urlSafety.formatUrlSafetyMetrics(metrics);
    }
    exportHtml() {
        return this.substrate.exportHtml();
    }
    exportMarkdown() {
        return this.substrate.exportMarkdown();
    }
    exportCsv() {
        return this.substrate.exportCsv();
    }
    clear() {
        this.substrate.clear();
    }
}
