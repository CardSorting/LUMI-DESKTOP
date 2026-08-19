/**
 * streaming-scrubber-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for Streaming Think Scrubber Subsystem (Phase 137 / ADR-113 / Target #77).
 */
import type { BroccoliStreamingScrubberSubstrate } from "./broccoli-streaming-scrubber-substrate.js";
import type { StreamingThinkScrubberWorkspaceSnapshot } from "../../../core/contracts/streaming-think-scrubber.contracts.js";
export interface StreamingScrubberSnapshotFrame {
    readonly frameId: number;
    readonly snapshotId: string;
    readonly timestamp: number;
    readonly snapshot: StreamingThinkScrubberWorkspaceSnapshot;
}
export declare class StreamingScrubberSnapshotManager {
    private readonly substrate;
    private readonly history;
    private readonly snapshotStorage;
    private readonly maxFrames;
    constructor(substrate: BroccoliStreamingScrubberSubstrate, maxFrames?: number);
    takeSnapshot(snapshotId: string): StreamingThinkScrubberWorkspaceSnapshot;
    captureSnapshot(frameId: number): StreamingThinkScrubberWorkspaceSnapshot;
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
    getHistory(): readonly StreamingScrubberSnapshotFrame[];
}
