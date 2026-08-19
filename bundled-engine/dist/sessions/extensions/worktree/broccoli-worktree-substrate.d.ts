/**
 * broccoli-worktree-substrate.ts
 *
 * In-memory Broccolidb repository storing allocated git worktrees, branch metadata,
 * commit ledgers, and merge audit trails (Phase 123 / ADR-099 / Target #56).
 */
import type { WorktreeConfig, WorktreeDescriptor, WorktreeMetrics, WorktreeWorkspaceSnapshot } from "../../../core/contracts/worktree.contracts.js";
export declare class BroccoliWorktreeSubstrate {
    private config;
    private readonly worktrees;
    private totalCreated;
    private totalPruned;
    private totalMerged;
    setConfig(config: Partial<WorktreeConfig>): void;
    getConfig(): WorktreeConfig;
    registerWorktree(worktree: WorktreeDescriptor): void;
    updateWorktree(id: string, updates: Partial<WorktreeDescriptor>): WorktreeDescriptor | undefined;
    getWorktree(id: string): WorktreeDescriptor | undefined;
    getWorktreeBySubagent(subagentId: string): WorktreeDescriptor | undefined;
    getWorktreeByPath(path: string): WorktreeDescriptor | undefined;
    recordPrune(id: string): boolean;
    recordMerge(id: string): boolean;
    getAllWorktrees(): readonly WorktreeDescriptor[];
    getActiveWorktrees(): readonly WorktreeDescriptor[];
    getMetrics(): WorktreeMetrics;
    createSnapshot(snapshotId: string): WorktreeWorkspaceSnapshot;
    restoreSnapshot(snapshot: WorktreeWorkspaceSnapshot): void;
    clear(): void;
}
