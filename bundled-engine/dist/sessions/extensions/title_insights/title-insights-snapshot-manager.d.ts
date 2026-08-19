/**
 * title-insights-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback
 * for Title Generation & Conversation Insights Substrate (< 0.05 ms SLA) (Target #42 / Phase 109 / ADR-085).
 */
import type { BroccoliTitleInsightsSubstrate } from "./broccoli-title-insights-substrate.js";
import type { TitleInsightsWorkspaceSnapshot } from "../../../core/contracts/title-insights.contracts.js";
export declare class TitleInsightsSnapshotManager {
    private readonly snapshots;
    private readonly frameSnapshots;
    private readonly substrate;
    private static readonly MAX_SNAPSHOTS;
    constructor(substrate: BroccoliTitleInsightsSubstrate);
    takeSnapshot(snapshotId: string): TitleInsightsWorkspaceSnapshot;
    captureSnapshot(frameIndex: number): TitleInsightsWorkspaceSnapshot;
    restoreFrameSnapshot(frameIndex: number): {
        success: boolean;
        durationMs: number;
        error?: string;
    };
    restoreSnapshot(snapshotIdOrSnapshot: string | TitleInsightsWorkspaceSnapshot): boolean;
    deleteSnapshot(snapshotId: string): boolean;
    hasSnapshot(snapshotId: string): boolean;
    getSnapshotCount(): number;
    clearAllSnapshots(): void;
}
