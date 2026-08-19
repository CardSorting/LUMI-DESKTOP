/**
 * process-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rewind for the background process substrate.
 */
import type { ProcessSessionSnapshot } from "../../../core/contracts/process.contracts.js";
import { BroccoliProcessSubstrate } from "./broccoli-process-substrate.js";
export interface ProcessSnapshotFrame {
    readonly frameId: number;
    readonly timestamp: number;
    readonly snapshot: ProcessSessionSnapshot;
}
export declare class ProcessSnapshotManager {
    private readonly history;
    private readonly substrate;
    private readonly maxFrames;
    constructor(substrate: BroccoliProcessSubstrate, maxFrames?: number);
    /**
     * Captures an atomic snapshot associated with the given engine frame tick.
     */
    captureFrame(frameId: number): ProcessSnapshotFrame;
    /**
     * Rewinds the substrate to the exact state at frameId in O(1) time.
     */
    rewindToFrame(frameId: number): boolean;
    getHistory(): readonly ProcessSnapshotFrame[];
    clear(): void;
}
