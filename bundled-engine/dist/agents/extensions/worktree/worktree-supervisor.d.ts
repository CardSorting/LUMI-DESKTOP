/**
 * worktree-supervisor.ts
 *
 * Master supervisor coordinating subagent git worktree provisioning, branch isolation,
 * status inspection, auto-pruning, and in-memory substrate tracking (Phase 123 / ADR-099 / Target #56).
 */
import type { BroccoliWorktreeSubstrate } from "../../../sessions/extensions/worktree/broccoli-worktree-substrate.js";
import type { DeterministicGitWorktree } from "./deterministic-git-worktree.js";
import type { WorktreeConfig, WorktreeDescriptor, WorktreeMetrics } from "../../../core/contracts/worktree.contracts.js";
export declare class WorktreeSupervisor {
    private readonly substrate;
    private readonly engine;
    constructor(substrate: BroccoliWorktreeSubstrate, engine: DeterministicGitWorktree);
    configure(config: Partial<WorktreeConfig>): void;
    getConfig(): WorktreeConfig;
    createWorktree(repoRoot: string, subagentId: string, baseCommit?: string): WorktreeDescriptor;
    inspectWorktree(idOrPath: string, stagedFiles?: string[], unstagedFiles?: string[], commitCount?: number): WorktreeDescriptor;
    cleanupWorktree(idOrPath: string, force?: boolean): {
        success: boolean;
        pruned: boolean;
        reason: string;
    };
    mergeBranch(idOrPath: string, targetBranch?: string, conflictFiles?: string[]): {
        success: boolean;
        mergeCommit?: string;
        conflictFiles?: string[];
    };
    getActiveWorktrees(): readonly WorktreeDescriptor[];
    getAllWorktrees(): readonly WorktreeDescriptor[];
    getMetrics(): WorktreeMetrics;
    clear(): void;
}
