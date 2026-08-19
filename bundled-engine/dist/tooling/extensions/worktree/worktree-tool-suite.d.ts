/**
 * worktree-tool-suite.ts
 *
 * Model tool definitions exposing Git Worktree Isolation & Branch Sandboxing to agents
 * (Phase 123 / ADR-099 / Target #56).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import type { WorktreeSupervisor } from "../../../agents/extensions/worktree/worktree-supervisor.js";
export declare class WorktreeToolSuite {
    private readonly supervisor;
    constructor(supervisor: WorktreeSupervisor);
    getTools(): ToolDefinition[];
}
