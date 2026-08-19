/**
 * context-breakdown-supervisor.ts
 *
 * Master supervisor coordinating live context token estimation, categorical attribution,
 * compression threshold monitoring, and telemetry ledgers (Phase 127 / ADR-103 / Target #60).
 */
export class ContextBreakdownSupervisor {
    substrate;
    engine;
    constructor(substrate, engine) {
        this.substrate = substrate;
        this.engine = engine;
    }
    configure(config) {
        this.substrate.setConfig(config);
    }
    getConfig() {
        return this.substrate.getConfig();
    }
    /**
     * Computes a full categorical token breakdown, records metrics, and caches the latest report.
     */
    computeBreakdown(params) {
        const config = this.substrate.getConfig();
        const report = this.engine.computeBreakdown(params, config);
        this.substrate.setLatestReport(report);
        return report;
    }
    /**
     * Returns ASCII bar for latest report or a freshly computed report.
     */
    renderBar(report, width = 40) {
        const targetReport = report || this.substrate.getLatestReport();
        if (!targetReport) {
            return "[░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░] 0% (0 / 128,000 tokens)";
        }
        return this.engine.renderAsciiBar(targetReport, width);
    }
    /**
     * Checks if latest reported token volume is approaching the compression threshold.
     */
    isCompressionImminent() {
        const report = this.substrate.getLatestReport();
        return report ? report.compressionImminent : false;
    }
    getLatestReport() {
        return this.substrate.getLatestReport();
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    clear() {
        this.substrate.clear();
    }
}
