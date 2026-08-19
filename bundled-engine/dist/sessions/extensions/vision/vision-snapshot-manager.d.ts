/**
 * vision-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback for the Multimodal Vision Substrate.
 */
import type { VisionWorkspaceSnapshot } from "../../../core/contracts/vision.contracts.js";
import { BroccoliVisionSubstrate } from "./broccoli-vision-substrate.js";
export interface VisionSnapshotFrame {
    readonly frameId: number;
    readonly timestamp: number;
    readonly snapshot: VisionWorkspaceSnapshot;
}
export declare class VisionSnapshotManager {
    private readonly history;
    private readonly substrate;
    private readonly maxFrames;
    constructor(substrate: BroccoliVisionSubstrate, maxFrames?: number);
    captureFrame(frameId: number): VisionSnapshotFrame;
    rewindToFrame(frameId: number): boolean;
    getHistory(): readonly VisionSnapshotFrame[];
    clear(): void;
}
