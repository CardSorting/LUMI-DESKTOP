/**
 * terminal-cleaner-supervisor.ts
 *
 * Master supervisor coordinating text output sanitization, display safety,
 * opaque document protections, health matrix audits, and operational metrics (Phase 136 / ADR-112 / Target #76).
 */
export class TerminalCleanerSupervisor {
    substrate;
    engine;
    constructor(substrate, engine) {
        this.substrate = substrate;
        this.engine = engine;
    }
    getSubstrate() {
        return this.substrate;
    }
    getEngine() {
        return this.engine;
    }
    configure(config) {
        this.substrate.setConfig(config);
    }
    getConfig() {
        return this.substrate.getConfig();
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    auditHealth() {
        return this.substrate.auditHealth();
    }
    /**
     * Strips ANSI escape sequences from text (e.g. before returning tool output to LLM).
     */
    stripAnsi(text) {
        const config = this.substrate.getConfig();
        if (!config.enabled || !config.stripAnsiSequences) {
            return text;
        }
        const res = this.engine.stripAnsi(text);
        this.substrate.recordClean({
            ansiStrippedCount: res.wasModified ? 1 : 0,
            fastPath: res.fastPath,
        });
        return res.cleaned;
    }
    /**
     * Sanitizes untrusted text for safe terminal display, eliminating control bytes and \r spoofing.
     */
    sanitizeDisplayText(text) {
        const config = this.substrate.getConfig();
        if (!config.enabled) {
            return text;
        }
        const res = this.engine.sanitizeDisplayText(text);
        this.substrate.recordClean({
            controlFilteredCount: res.wasModified ? 1 : 0,
            fastPath: res.fastPath,
        });
        return res.cleaned;
    }
    /**
     * Performs high-precision text cleaning and returns detailed telemetry.
     */
    cleanWithMetrics(text, mode = "sanitize_display") {
        const res = this.engine.cleanWithMetrics(text, mode);
        this.substrate.recordEvent({
            id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            mode,
            originalLength: res.originalLength,
            cleanedLength: res.cleanedLength,
            ansiCodesCount: res.ansiCodesCount,
            controlCharsCount: res.controlCharsCount,
            durationMs: res.durationMs,
            timestamp: Date.now(),
        });
        return res;
    }
    /**
     * Classifies a path as text, binary, opaque_document, or pdf.
     */
    classifyPath(filePath) {
        return this.engine.classifyPath(filePath);
    }
    /**
     * Checks whether a path can safely receive a plain-text write/patch.
     */
    canWriteAsText(filePath) {
        const config = this.substrate.getConfig();
        const result = this.engine.canWriteAsText(filePath, config);
        if (!result.allowed) {
            this.substrate.recordBlockedOpaqueWrite();
        }
        return result;
    }
    getGroupedEvents(groupBy, sortBy, direction) {
        return this.substrate.getGroupedEvents(groupBy, sortBy, direction);
    }
    queryDsl(query) {
        return this.substrate.queryEventsDsl(query);
    }
    bulkPurge(ids) {
        return this.substrate.bulkPurgeEvents(ids);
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
