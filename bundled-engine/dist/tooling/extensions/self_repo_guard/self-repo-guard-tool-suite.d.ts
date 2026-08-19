/**
 * self-repo-guard-tool-suite.ts
 *
 * Model tool surface for Deterministic Self-Repository Mutation Guard,
 * Shell Worktree Context Tracker & Module-Skew Firewall Subsystem (Phase 138 / ADR-114 / Target #78):
 * 30 specialized model tools for evaluating git commands, inspecting incidents,
 * querying DSL, swimlanes, dashboards, and HTML/Markdown/CSV exports.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { SelfRepoGuardSupervisor } from "../../../agents/extensions/self_repo_guard/self-repo-guard-supervisor.js";
export declare class SelfRepoGuardToolSuite {
    private readonly supervisor;
    private readonly snapshotManager;
    constructor(supervisor: SelfRepoGuardSupervisor);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
