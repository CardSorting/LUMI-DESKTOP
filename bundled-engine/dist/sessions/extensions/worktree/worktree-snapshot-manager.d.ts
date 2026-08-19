/**
 * worktree-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for Git Worktree Subsystem (Phase 123 / ADR-099 / Target #56).
 */
import type { BroccoliWorktreeSubstrate } from "./broccoli-worktree-substrate.js";
import type { WorktreeWorkspaceSnapshot } from "../../../core/contracts/worktree.contracts.js";
export declare class WorktreeSnapshotManager {
    private readonly substrate;
    private readonly snapshotStorage;
    constructor(substrate: BroccoliWorktreeSubstrate);
    takeSnapshot(snapshotId: string): WorktreeWorkspaceSnapshot;
    restoreSnapshot(snapshotId: string): boolean;
    deleteSnapshot(snapshotId: string): boolean;
    clearAllSnapshots(): void;
    hasSnapshot(snapshotId: string): boolean;
    getSnapshotCount(): number;
}
