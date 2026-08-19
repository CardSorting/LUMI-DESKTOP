import type { IWorktreeManager, WorktreeIsolationSpec } from "../../../core/contracts/delegation.contracts.js";
import type { AnchoredHands } from "../hashline/hands.js";
/**
 * AnchoredWorktreeManager.
 * Absorbed under ADR-015 (AKD-DSO Osmosis Paradigm).
 *
 * Manages sandboxed Git worktree lifecycles and virtual branch worktrees,
 * allowing subagents to safely mutate source code without contaminating the primary working copy.
 */
export declare class AnchoredWorktreeManager implements IWorktreeManager {
    private readonly hands?;
    private readonly activeWorktrees;
    private readonly stagedFilesPerBranch;
    constructor(hands?: AnchoredHands);
    createIsolatedWorktree(spec: WorktreeIsolationSpec): Promise<{
        success: boolean;
        path?: string;
        error?: string;
    }>;
    recordFileModification(branchName: string, filePath: string): void;
    mergeWorktreeChanges(branchName: string): Promise<{
        success: boolean;
        commitSha?: string;
        filesChanged: readonly string[];
        error?: string;
    }>;
    cleanupWorktree(worktreePath: string): Promise<{
        success: boolean;
        error?: string;
    }>;
    getActiveWorktreesCount(): number;
}
