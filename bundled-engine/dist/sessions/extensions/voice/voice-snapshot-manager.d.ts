/**
 * voice-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback for the Real-Time Voice & Audio Substrate.
 */
import type { VoiceWorkspaceSnapshot } from "../../../core/contracts/voice.contracts.js";
import { BroccoliVoiceSubstrate } from "./broccoli-voice-substrate.js";
export interface VoiceSnapshotFrame {
    readonly frameId: number;
    readonly timestamp: number;
    readonly snapshot: VoiceWorkspaceSnapshot;
}
export declare class VoiceSnapshotManager {
    private readonly history;
    private readonly substrate;
    private readonly maxFrames;
    constructor(substrate: BroccoliVoiceSubstrate, maxFrames?: number);
    /**
     * Captures an atomic snapshot of voice session states and profiles at the given frame tick.
     */
    captureFrame(frameId: number): VoiceSnapshotFrame;
    /**
     * Restores voice session state to the exact frameId in O(1) time.
     */
    rewindToFrame(frameId: number): boolean;
    getHistory(): readonly VoiceSnapshotFrame[];
    clear(): void;
}
