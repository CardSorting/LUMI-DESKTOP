/**
 * thread-context-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for Async Context Propagation Subsystem (Phase 133 / ADR-109 / Target #66).
 */
import type { BroccoliThreadContextSubstrate } from "./broccoli-thread-context-substrate.js";
import type { ThreadContextWorkspaceSnapshot } from "../../../core/contracts/thread-context.contracts.js";
export declare class ThreadContextSnapshotManager {
    private readonly substrate;
    private readonly snapshotStorage;
    private readonly frameSnapshots;
    private static readonly MAX_SNAPSHOTS;
    constructor(substrate: BroccoliThreadContextSubstrate);
    takeSnapshot(snapshotId: string): ThreadContextWorkspaceSnapshot;
    captureSnapshot(frameIndex: number): ThreadContextWorkspaceSnapshot;
    restoreFrameSnapshot(frameIndex: number): {
        success: boolean;
        durationMs: number;
        error?: string;
    };
    restoreSnapshot(snapshotIdOrSnapshot: string | ThreadContextWorkspaceSnapshot): boolean;
    deleteSnapshot(snapshotId: string): boolean;
    clearAllSnapshots(): void;
    hasSnapshot(snapshotId: string): boolean;
    getSnapshotCount(): number;
}
