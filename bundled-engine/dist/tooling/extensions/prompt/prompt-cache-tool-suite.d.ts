/**
 * prompt-cache-tool-suite.ts
 *
 * Model tool surface for Deterministic Byte-Stable Prompt Cache Boundary,
 * Progressive System Envelope & Reasoning Sanitizer Subsystem (Phase 93 / ADR-045 / Target #82):
 * 30 specialized model tools for calculating envelopes, injecting breakpoints,
 * sanitizing reasoning tags, querying DSL, swimlanes, dashboards, and HTML/Markdown/CSV exports.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { PromptCacheSupervisor } from "../../../agents/extensions/prompt/prompt-cache-supervisor.js";
export declare class PromptCacheToolSuite {
    private readonly supervisor;
    private readonly snapshotManager;
    constructor(supervisor: PromptCacheSupervisor);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
