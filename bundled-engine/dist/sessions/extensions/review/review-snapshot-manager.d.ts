/**
 * review-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback (< 0.05 ms SLA)
 * for Background Review Subsystem (Phase 96 / ADR-048 / Target #67).
 */
import type { ReviewWorkspaceSnapshot } from "../../../core/contracts/background-review.contracts.js";
import type { BroccoliReviewSubstrate } from "./broccoli-review-substrate.js";
export declare class ReviewSnapshotManager {
    private readonly substrate;
    private readonly frameSnapshots;
    private readonly namedSnapshots;
    private static readonly MAX_SNAPSHOTS;
    constructor(substrate: BroccoliReviewSubstrate);
    captureSnapshot(frameIndex: number): ReviewWorkspaceSnapshot;
    captureFrame(frameIndex: number): void;
    restoreFrameSnapshot(frameIndex: number): {
        success: boolean;
        durationMs: number;
        error?: string;
    };
    rewindToFrame(frameIndex: number): boolean;
    takeSnapshot(name: string): ReviewWorkspaceSnapshot;
    restoreSnapshot(name: string): boolean;
    getSnapshot(frameIndex: number): ReviewWorkspaceSnapshot | undefined;
    clear(): void;
}
