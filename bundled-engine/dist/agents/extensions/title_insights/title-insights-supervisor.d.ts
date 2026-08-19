/**
 * title-insights-supervisor.ts
 *
 * Master Supervisor coordinating Two-Stage Session Titling, Provenance Tracking,
 * Activity Event Recording & Conversation Insights (Target #42 / Phase 109 / ADR-085).
 */
import { DeterministicTitleGenerator } from "./deterministic-title-generator.js";
import { ConversationInsightsEngine } from "./conversation-insights-engine.js";
import type { BroccoliTitleInsightsSubstrate } from "../../../sessions/extensions/title_insights/broccoli-title-insights-substrate.js";
import type { SessionTitleRecord, SessionTitleProvenance, TitleGenerationOptions, TitleGenerationResult, SessionActivityEvent, ConversationInsightsReport } from "../../../core/contracts/title-insights.contracts.js";
export declare class TitleInsightsSupervisor {
    readonly titleGenerator: DeterministicTitleGenerator;
    readonly insightsEngine: ConversationInsightsEngine;
    private readonly substrate;
    constructor(substrate: BroccoliTitleInsightsSubstrate, titleGenerator?: DeterministicTitleGenerator, insightsEngine?: ConversationInsightsEngine);
    /**
     * Handle an opening user message for a session.
     * Runs instant Stage 1 derived titling, records to substrate, and optionally triggers Stage 2 LLM upgrade.
     */
    handleOpeningMessage(sessionId: string, userMessage: string, options?: TitleGenerationOptions, llmCall?: (prompt: string) => Promise<string>): Promise<TitleGenerationResult>;
    /**
     * Explicitly set or rename a session title with a specific provenance.
     * Setting with provenance 'user' guarantees it cannot be overwritten by LLM or derived titles.
     */
    setTitle(sessionId: string, title: string, provenance?: SessionTitleProvenance): boolean;
    getTitle(sessionId: string): SessionTitleRecord | undefined;
    getAllTitles(): readonly SessionTitleRecord[];
    deleteTitle(sessionId: string): boolean;
    recordActivity(event: SessionActivityEvent): void;
    generateInsights(days?: number, sourceFilter?: string): ConversationInsightsReport;
    formatTerminalReport(report: ConversationInsightsReport): string;
    getUsageBreakdown(days?: number, sourceFilter?: string): {
        tools: readonly import("../../../core/contracts/title-insights.contracts.js").ToolUsageMetric[];
        skills: {
            readonly summary: {
                readonly totalSkillLoads: number;
                readonly totalSkillEdits: number;
                readonly totalSkillActions: number;
                readonly distinctSkillsUsed: number;
            };
            readonly topSkills: readonly import("../../../core/contracts/title-insights.contracts.js").SkillUsageMetric[];
        };
        tokenEconomics: import("../../../core/contracts/title-insights.contracts.js").SessionTokenEconomics;
    };
    auditHealth(): import("../../../core/contracts/title-insights.contracts.js").TitleInsightsHealthAuditReport;
    getMetrics(): import("../../../core/contracts/title-insights.contracts.js").TitleInsightsMetricsReport;
    getGroupedTitles(groupBy?: any, sortBy?: any, direction?: any): readonly import("../../../core/contracts/title-insights.contracts.js").TitleInsightsGroupedLane[];
    queryDsl(query: any): readonly SessionTitleRecord[];
    bulkPurge(sessionIds: readonly string[]): import("../../../core/contracts/title-insights.contracts.js").TitleInsightsBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
    getSubstrate(): BroccoliTitleInsightsSubstrate;
}
