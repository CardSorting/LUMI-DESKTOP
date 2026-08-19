/**
 * subdir-hints-tool-suite.ts
 *
 * Model tool surface for Progressive Subdirectory Context Discovery & Dynamic Hints
 * Subsystem (Phase 129 / ADR-105 / Target #84):
 * 30 specialized model tools for evaluating tool paths, registering virtual rules,
 * querying DSL, swimlanes, dashboards, and HTML/Markdown/CSV exports.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { SubdirHintsSupervisor } from "../../../agents/extensions/subdir_hints/subdir-hints-supervisor.js";
export declare class SubdirHintsToolSuite {
    private readonly supervisor;
    private readonly snapshotManager;
    constructor(supervisor: SubdirHintsSupervisor);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
