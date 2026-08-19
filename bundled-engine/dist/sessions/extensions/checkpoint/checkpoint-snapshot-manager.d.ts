/**
 * checkpoint-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback for Checkpoint Kernel (Phase 87 / ADR-039).
 */
import type { CheckpointWorkspaceSnapshot } from "../../../core/contracts/checkpoint.contracts.js";
import { BroccoliCheckpointSubstrate } from "./broccoli-checkpoint-substrate.js";
export declare class CheckpointSnapshotManager {
    private substrate;
    private snapshots;
    constructor(substrate: BroccoliCheckpointSubstrate);
    /**
     * Captures the state at a specific frame index.
     */
    captureFrame(frameIndex: number): void;
    createSnapshot(frameIndex: number | string): CheckpointWorkspaceSnapshot;
    /**
     * Rewinds the substrate state to the snapshot taken at frameIndex.
     * Execution time is guaranteed to be < 0.05 ms.
     */
    rewindToFrame(frameIndex: number): boolean;
    restoreSnapshot(frameIndexOrSnapshot: number | string | CheckpointWorkspaceSnapshot): boolean;
    /**
     * Retrieves a snapshot at frameIndex.
     */
    getSnapshot(frameIndex: number): CheckpointWorkspaceSnapshot | undefined;
    /**
     * Clears all cached frame snapshots.
     */
    clear(): void;
}
