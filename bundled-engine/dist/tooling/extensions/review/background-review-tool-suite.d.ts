/**
 * background-review-tool-suite.ts
 *
 * Model tool surface for Autonomous Background Review, Post-Turn Self-Improvement & Insights (Phase 96 / ADR-048 / Target #67):
 * 30 specialized model tools for running reviews, promoting candidate facts/skills, synthesizing titles,
 * computing insights, DSL search, swimlanes, dashboards, and exporters.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { BackgroundReviewSupervisor } from "../../../agents/extensions/review/background-review-supervisor.js";
export declare class BackgroundReviewToolSuite {
    private readonly supervisor;
    private readonly snapshotManager;
    constructor(supervisor: BackgroundReviewSupervisor);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>, _cwd?: string): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
