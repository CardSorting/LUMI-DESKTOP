/**
 * title-insights-supervisor.ts
 *
 * Master Supervisor coordinating Two-Stage Session Titling, Provenance Tracking,
 * Activity Event Recording & Conversation Insights (Target #42 / Phase 109 / ADR-085).
 */
import { DeterministicTitleGenerator } from "./deterministic-title-generator.js";
import { ConversationInsightsEngine } from "./conversation-insights-engine.js";
export class TitleInsightsSupervisor {
    titleGenerator;
    insightsEngine;
    substrate;
    constructor(substrate, titleGenerator = new DeterministicTitleGenerator(), insightsEngine) {
        this.substrate = substrate;
        this.titleGenerator = titleGenerator;
        this.insightsEngine = insightsEngine || new ConversationInsightsEngine(substrate);
    }
    /**
     * Handle an opening user message for a session.
     * Runs instant Stage 1 derived titling, records to substrate, and optionally triggers Stage 2 LLM upgrade.
     */
    async handleOpeningMessage(sessionId, userMessage, options = {}, llmCall) {
        const existing = this.substrate.getTitle(sessionId);
        if (existing && existing.provenance === "user") {
            return {
                success: true,
                title: existing.title,
                provenance: "user",
                stage: "user_custom",
                latencyMs: 0,
                tokensUsed: 0,
                costUsd: 0,
            };
        }
        const result = await this.titleGenerator.generateTitle(userMessage, options, llmCall);
        const now = Date.now();
        const record = {
            sessionId,
            title: result.title,
            provenance: result.provenance,
            language: options.language,
            latencyMs: result.latencyMs,
            costUsd: result.costUsd,
            inputChars: userMessage.length,
            createdAt: existing?.createdAt || now,
            updatedAt: now,
        };
        this.substrate.recordTitle(record);
        return result;
    }
    /**
     * Explicitly set or rename a session title with a specific provenance.
     * Setting with provenance 'user' guarantees it cannot be overwritten by LLM or derived titles.
     */
    setTitle(sessionId, title, provenance = "user") {
        const clean = this.titleGenerator.cleanTitle(title) || title.trim();
        if (!clean)
            return false;
        const existing = this.substrate.getTitle(sessionId);
        const now = Date.now();
        const record = {
            sessionId,
            title: clean,
            provenance,
            latencyMs: 0,
            costUsd: 0,
            inputChars: clean.length,
            createdAt: existing?.createdAt || now,
            updatedAt: now,
        };
        return this.substrate.recordTitle(record);
    }
    getTitle(sessionId) {
        return this.substrate.getTitle(sessionId);
    }
    getAllTitles() {
        return this.substrate.getAllTitles();
    }
    deleteTitle(sessionId) {
        return this.substrate.deleteTitle(sessionId);
    }
    recordActivity(event) {
        this.substrate.recordActivity(event);
    }
    generateInsights(days = 30, sourceFilter) {
        return this.insightsEngine.generateReport(days, sourceFilter);
    }
    formatTerminalReport(report) {
        return this.insightsEngine.formatTerminalReport(report);
    }
    getUsageBreakdown(days = 30, sourceFilter) {
        return this.insightsEngine.getUsageBreakdown(days, sourceFilter);
    }
    auditHealth() {
        return this.substrate.auditHealth();
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    getGroupedTitles(groupBy, sortBy, direction) {
        return this.substrate.getGroupedTitles(groupBy, sortBy, direction);
    }
    queryDsl(query) {
        return this.substrate.queryTitlesDsl(query);
    }
    bulkPurge(sessionIds) {
        return this.substrate.bulkPurgeTitles(sessionIds);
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
    getSubstrate() {
        return this.substrate;
    }
}
