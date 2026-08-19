/**
 * tool-disclosure-tool-suite.ts
 *
 * Model tool surface for Progressive Tool Disclosure, Dynamic Schema Gateway
 * & Deferred Tooling Subsystem (Phase 91 / ADR-043 / Target #83):
 * 30 specialized model tools for searching catalog, describing deferred schemas,
 * tiered budgeting, querying DSL, swimlanes, dashboards, and HTML/Markdown/CSV exports.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { ToolDisclosureSupervisor } from "../../../agents/extensions/disclosure/tool-disclosure-supervisor.js";
export declare class ToolDisclosureToolSuite {
    private readonly supervisor;
    private readonly snapshotManager;
    constructor(supervisor: ToolDisclosureSupervisor);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
