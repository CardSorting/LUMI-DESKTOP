/**
 * patch-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback (< 0.05 ms SLA)
 * for the Patch & File Mutation substrate (Phase 77 / ADR-029 / Target #74).
 */
import type { FileMutationSnapshot } from "../../../core/contracts/patch-mutation.contracts.js";
import type { BroccoliPatchSubstrate } from "./broccoli-patch-substrate.js";
export interface PatchSnapshotFrame {
    readonly frameId: number;
    readonly timestamp: number;
    readonly snapshot: FileMutationSnapshot;
}
export declare class PatchSnapshotManager {
    private readonly history;
    private readonly substrate;
    private readonly maxFrames;
    constructor(substrate: BroccoliPatchSubstrate, maxFrames?: number);
    captureSnapshot(frameId: number): FileMutationSnapshot;
    captureFrame(frameId: number): PatchSnapshotFrame;
    restoreFrameSnapshot(frameId: number): {
        success: boolean;
        durationMs: number;
        error?: string;
    };
    rewindToFrame(frameId: number): boolean;
    getHistory(): readonly PatchSnapshotFrame[];
    clear(): void;
}
