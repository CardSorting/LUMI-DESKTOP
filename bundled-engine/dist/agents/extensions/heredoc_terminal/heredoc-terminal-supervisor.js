/**
 * heredoc-terminal-supervisor.ts
 *
 * Master supervisor coordinating pre-execution command sanitization, safety evaluation,
 * script heredoc wrapping, actionable terminal diagnostics, SLA health audits, and rollback recovery
 * (Phase 110 / ADR-086 / Target #86).
 */
export class HeredocTerminalSupervisor {
    substrate;
    sanitizer;
    diagnosticsEngine;
    constructor(substrate, sanitizer, diagnosticsEngine) {
        this.substrate = substrate;
        this.sanitizer = sanitizer;
        this.diagnosticsEngine = diagnosticsEngine;
    }
    /**
     * Pre-execution hook: Sanitize heredocs and evaluate safety.
     */
    preProcessCommand(command) {
        const sanitization = this.sanitizer.stripInertHeredocBodies(command);
        const safety = this.sanitizer.classifyCommandSafety(command);
        this.substrate.recordResult(sanitization, safety);
        return { sanitization, safety };
    }
    /**
     * Synthesize multi-line script heredoc command.
     */
    synthesizeScript(scriptContent, options = {}) {
        return this.sanitizer.synthesizeScriptHeredoc(scriptContent, options);
    }
    /**
     * Post-execution hook: Diagnose exit code and stderr.
     */
    postProcessExecution(exitCode, stdout, stderr, executionTimeMs) {
        const diagnostics = this.diagnosticsEngine.diagnose(exitCode, stdout, stderr, executionTimeMs);
        if (exitCode !== 0) {
            this.substrate.recordDiagnostics(diagnostics);
        }
        return diagnostics;
    }
    // ---------------------------------------------------------------------------
    // Substrate Telemetry, Health, and Swimlane Queries
    // ---------------------------------------------------------------------------
    auditHealth() {
        return this.substrate.auditHealth();
    }
    getMetricsReport() {
        return this.substrate.getMetricsReport();
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    getRecentLogs(limit = 50) {
        return this.substrate.getRecentLogs(limit);
    }
    getRecentDiagnostics(limit = 50) {
        return this.substrate.getRecentDiagnostics(limit);
    }
    getGroupedRecords(groupBy = "riskLevel", sortBy = "timestamp", direction = "desc") {
        return this.substrate.getGroupedRecords(groupBy, sortBy, direction);
    }
    queryDsl(query) {
        return this.substrate.queryRecordsDsl(query);
    }
    bulkPurge(recordIds) {
        return this.substrate.bulkPurgeRecords(recordIds);
    }
    undo() {
        return this.substrate.undo();
    }
    redo() {
        return this.substrate.redo();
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
    getConfig() {
        return this.substrate.getConfig();
    }
    configure(patch) {
        this.substrate.updateConfig(patch);
    }
}
