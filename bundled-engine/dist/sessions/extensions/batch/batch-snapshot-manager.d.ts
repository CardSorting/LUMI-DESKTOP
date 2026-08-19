/**
 * batch-snapshot-manager.ts
 *
 * High-performance frame snapshot manager for the Batch Evaluation & Benchmark Runner Subsystem
 * enabling frame-perfect state capture and O(1) state rewind (< 0.05 ms SLA) (Phase 84 / ADR-036).
 */
import type { BatchWorkspaceSnapshot } from "../../../core/contracts/batch.contracts.js";
import { BroccoliBatchSubstrate } from "./broccoli-batch-substrate.js";
export declare class BatchSnapshotManager {
    private readonly substrate;
    private readonly frameSnapshots;
    private static readonly MAX_SNAPSHOTS;
    constructor(substrate: BroccoliBatchSubstrate);
    /**
     * Captures a deep workspace snapshot pinned to a specific execution frame.
     */
    captureSnapshot(frameIndex: number): BatchWorkspaceSnapshot;
    /**
     * Restores workspace state to a captured execution frame in < 0.05 ms SLA.
     */
    restoreSnapshot(frameIndex: number): {
        success: boolean;
        durationMs: number;
        error?: string;
    };
    getSnapshot(frameIndex: number): BatchWorkspaceSnapshot | undefined;
    clear(): void;
}
