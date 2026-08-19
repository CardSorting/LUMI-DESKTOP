/**
 * prompt-cache-supervisor.ts
 *
 * Master Prompt Cache Supervisor coordinating byte-stable system envelopes,
 * 4-breakpoint cache control planning, and <think> reasoning scrubbing (Phase 93 / ADR-045 / Target #82).
 */
import { DeterministicPromptCacher } from "../../../tooling/extensions/prompt/deterministic-prompt-cacher.js";
import { BroccoliPromptCacheSubstrate } from "../../../sessions/extensions/prompt/broccoli-prompt-cache-substrate.js";
export class PromptCacheSupervisor {
    cacher;
    substrate;
    constructor(cacher, substrate) {
        this.cacher = cacher;
        this.substrate = substrate;
    }
    getSubstrate() {
        return this.substrate;
    }
    getCacher() {
        return this.cacher;
    }
    configure(config) {
        this.substrate.setConfig(config);
    }
    getConfig() {
        return this.substrate.getConfig();
    }
    /**
     * Generates and stores a byte-stable prompt cache plan.
     */
    generatePlan(systemPrompt, messages = [], tools = []) {
        const envelope = this.cacher.buildCachePlan(systemPrompt, messages, tools);
        this.substrate.setLatestEnvelope(envelope);
        return envelope;
    }
    /**
     * Scrubs raw <think> tags and chain-of-thought tokens from assistant outputs.
     */
    sanitizeAssistantResponse(rawContent) {
        const result = this.cacher.scrubReasoning(rawContent);
        this.substrate.recordSanitization(result);
        return result;
    }
    /**
     * Retrieves the latest active prompt cache envelope.
     */
    getLatestEnvelope() {
        return this.substrate.getLatestEnvelope();
    }
    /**
     * Retrieves the sanitization history.
     */
    getSanitizationStats() {
        return this.substrate.getSanitizationHistory();
    }
    auditHealth() {
        return this.substrate.auditHealth();
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    getMetricsReport() {
        return this.substrate.getMetricsReport();
    }
    getGroupedBreakpoints(groupBy, sortBy, direction) {
        return this.substrate.getGroupedBreakpoints(groupBy, sortBy, direction);
    }
    queryDsl(query) {
        return this.substrate.queryBreakpointsDsl(query);
    }
    bulkPurge(ids) {
        return this.substrate.bulkPurgeBreakpoints(ids);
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
