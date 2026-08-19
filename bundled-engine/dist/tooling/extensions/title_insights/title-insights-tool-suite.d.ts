/**
 * title-insights-tool-suite.ts
 *
 * Model tool surface for Two-Stage Epistemic Session Titling & Conversation Insights (Target #42 / Phase 109 / ADR-085):
 * 30 specialized model tools for generating titles, setting custom titles, recording activity,
 * generating reports, DSL search, swimlanes, dashboards, and exporters.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { TitleInsightsSupervisor } from "../../../agents/extensions/title_insights/title-insights-supervisor.js";
export declare class TitleInsightsToolSuite {
    private readonly supervisor;
    private readonly snapshotManager;
    constructor(supervisor: TitleInsightsSupervisor);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>, _cwd?: string): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
