/**
 * conversation-insights-engine.ts
 *
 * Multi-Dimensional Session Insights & ANSI Terminal Dashboard Engine (Target #42 / Phase 109 / ADR-085).
 */
import type { BroccoliTitleInsightsSubstrate } from "../../../sessions/extensions/title_insights/broccoli-title-insights-substrate.js";
import type { ConversationInsightsReport, ToolUsageMetric, SkillUsageMetric } from "../../../core/contracts/title-insights.contracts.js";
export declare class ConversationInsightsEngine {
    private readonly substrate;
    constructor(substrate: BroccoliTitleInsightsSubstrate);
    generateReport(days?: number, sourceFilter?: string): ConversationInsightsReport;
    getUsageBreakdown(days?: number, sourceFilter?: string): {
        tools: readonly ToolUsageMetric[];
        skills: {
            readonly summary: {
                readonly totalSkillLoads: number;
                readonly totalSkillEdits: number;
                readonly totalSkillActions: number;
                readonly distinctSkillsUsed: number;
            };
            readonly topSkills: readonly SkillUsageMetric[];
        };
        tokenEconomics: import("../../../core/contracts/title-insights.contracts.js").SessionTokenEconomics;
    };
    /**
     * Render simple horizontal bar chart string.
     */
    renderBar(value: number, max: number, maxWidth?: number): string;
    /**
     * Format full ANSI terminal dashboard report.
     */
    formatTerminalReport(report: ConversationInsightsReport): string;
}
