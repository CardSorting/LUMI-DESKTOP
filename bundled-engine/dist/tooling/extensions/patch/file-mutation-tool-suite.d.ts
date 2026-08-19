/**
 * file-mutation-tool-suite.ts
 *
 * Model tool surface for Atomic File Mutation, Unified Patch Engine & VFS (Phase 77 / ADR-029 / Target #74):
 * 30 specialized model tools for applying unified diffs, atomic file writes, line replacements,
 * staging ledgers, DSL search, swimlanes, dashboards, and HTML/Markdown/CSV exporters.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { AtomicMutationSupervisor } from "../../../agents/extensions/patch/atomic-mutation-supervisor.js";
export declare class FileMutationToolSuite {
    private readonly supervisor;
    private readonly snapshotManager;
    constructor(supervisor: AtomicMutationSupervisor);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>, cwd?: string): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
