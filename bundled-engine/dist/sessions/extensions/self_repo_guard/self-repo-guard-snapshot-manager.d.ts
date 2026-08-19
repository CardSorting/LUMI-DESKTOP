/**
 * self-repo-guard-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for Self-Repository Guard Subsystem (Phase 138 / ADR-114 / Target #78).
 */
import type { BroccoliSelfRepoGuardSubstrate } from "./broccoli-self-repo-guard-substrate.js";
import type { SelfRepoGuardWorkspaceSnapshot } from "../../../core/contracts/self-repo-guard.contracts.js";
export interface SelfRepoGuardSnapshotFrame {
    readonly frameId: number;
    readonly snapshotId: string;
    readonly timestamp: number;
    readonly snapshot: SelfRepoGuardWorkspaceSnapshot;
}
export declare class SelfRepoGuardSnapshotManager {
    private readonly substrate;
    private readonly history;
    private readonly snapshotStorage;
    private readonly maxFrames;
    constructor(substrate: BroccoliSelfRepoGuardSubstrate, maxFrames?: number);
    takeSnapshot(snapshotId: string): SelfRepoGuardWorkspaceSnapshot;
    captureSnapshot(frameId: number): SelfRepoGuardWorkspaceSnapshot;
    restoreFrameSnapshot(frameId: number): {
        success: boolean;
        durationMs: number;
        error?: string;
    };
    restoreSnapshot(snapshotId: string): boolean;
    deleteSnapshot(snapshotId: string): boolean;
    clearAllSnapshots(): void;
    hasSnapshot(snapshotId: string): boolean;
    getSnapshotCount(): number;
    getHistory(): readonly SelfRepoGuardSnapshotFrame[];
}
