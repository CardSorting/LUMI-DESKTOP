/**
 * deterministic-git-worktree.ts
 *
 * Pure TypeScript Git Worktree Manager, Branch Sandboxing & Subagent Workspace Governance
 * (Phase 123 / ADR-099 / Target #56).
 */
import type { WorktreeConfig, WorktreeDescriptor } from "../../../core/contracts/worktree.contracts.js";
export declare class DeterministicGitWorktree {
    /**
     * Resolves the git repository root for the given directory path.
     */
    resolveRepoRoot(path: string): string | null;
    /**
     * Ensures that the worktrees folder (default: .worktrees/) is recorded in .gitignore.
     */
    ensureGitignore(repoRoot: string, worktreeDirName?: string): boolean;
    /**
     * Constructs an isolated WorktreeDescriptor for the given subagent.
     */
    createWorktreeDescriptor(repoRoot: string, subagentId: string, config: WorktreeConfig, baseCommit?: string): WorktreeDescriptor;
    /**
     * Evaluates worktree dirty state, committed count, and modified files.
     */
    evaluateStatus(worktree: WorktreeDescriptor, stagedFiles?: string[], unstagedFiles?: string[], commitCount?: number): {
        isDirty: boolean;
        commitCount: number;
        modifiedFiles: string[];
        status: WorktreeDescriptor["status"];
    };
    /**
     * Determines if a worktree is safe to prune automatically.
     */
    shouldAutoPrune(worktree: WorktreeDescriptor, autoPruneClean?: boolean): {
        canPrune: boolean;
        reason: string;
    };
    /**
     * Simulates/executes deterministic branch merge verification.
     */
    verifyMergeability(branch: string, targetBranch?: string, hasConflicts?: boolean, conflictingFiles?: string[]): {
        success: boolean;
        mergeCommit?: string;
        conflictFiles?: string[];
    };
}
