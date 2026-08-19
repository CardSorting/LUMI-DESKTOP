/**
 * broccoli-v4a-patch-substrate.ts
 *
 * In-memory Broccolidb repository storing applied V4A patch transactions,
 * modified file records, and aggregate engine metrics (Phase 119 / ADR-095 / Target #52).
 */
import type { V4aApplyResult, V4aPatchMetrics, V4aPatchWorkspaceSnapshot } from "../../../core/contracts/v4a-patch.contracts.js";
export declare class BroccoliV4aPatchSubstrate {
    private readonly patchHistory;
    private totalPatchesParsed;
    private totalPatchesApplied;
    private totalHunksProcessed;
    private totalFilesModified;
    recordParsedPatch(hunksCount: number): void;
    recordAppliedPatch(result: V4aApplyResult): void;
    getPatchHistory(): readonly V4aApplyResult[];
    getMetrics(): V4aPatchMetrics;
    createSnapshot(snapshotId: string): V4aPatchWorkspaceSnapshot;
    restoreSnapshot(snapshot: V4aPatchWorkspaceSnapshot): void;
    clear(): void;
}
