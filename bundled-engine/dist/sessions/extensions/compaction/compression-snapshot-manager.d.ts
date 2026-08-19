/**
 * compression-snapshot-manager.ts
 *
 * High-performance frame snapshot manager for Context Compression & Trajectory Compaction
 * enabling frame-perfect state capture and O(1) state rewind (< 0.05 ms SLA) (Phase 86 / ADR-038).
 */
import type { CompressionStateSnapshot, ICompressionSnapshotManager } from "../../../core/contracts/compression.contracts.js";
import { BroccoliCompressionSubstrate } from "./broccoli-compression-substrate.js";
export declare class CompressionSnapshotManager implements ICompressionSnapshotManager {
    private readonly substrate;
    private readonly frameSnapshots;
    private static readonly MAX_SNAPSHOTS;
    constructor(substrate: BroccoliCompressionSubstrate);
    createSnapshot(tick: number): CompressionStateSnapshot;
    restoreSnapshot(snapshot: CompressionStateSnapshot): void;
    /**
     * Captures a deep workspace snapshot pinned to an execution frame.
     */
    captureSnapshot(frameIndex: number): CompressionStateSnapshot;
    /**
     * Restores workspace state to a captured execution frame in < 0.05 ms SLA.
     */
    restoreFrameSnapshot(frameIndex: number): {
        success: boolean;
        durationMs: number;
        error?: string;
    };
    getSnapshot(frameIndex: number): CompressionStateSnapshot | undefined;
    clear(): void;
}
