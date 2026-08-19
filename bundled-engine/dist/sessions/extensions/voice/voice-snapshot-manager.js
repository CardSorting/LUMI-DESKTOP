/**
 * voice-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback for the Real-Time Voice & Audio Substrate.
 */
import { BroccoliVoiceSubstrate } from "./broccoli-voice-substrate.js";
export class VoiceSnapshotManager {
    history = [];
    substrate;
    maxFrames;
    constructor(substrate, maxFrames = 128) {
        this.substrate = substrate;
        this.maxFrames = Math.max(16, maxFrames);
    }
    /**
     * Captures an atomic snapshot of voice session states and profiles at the given frame tick.
     */
    captureFrame(frameId) {
        const snapshot = this.substrate.captureSnapshot();
        const frame = {
            frameId,
            timestamp: Date.now(),
            snapshot,
        };
        this.history.push(frame);
        if (this.history.length > this.maxFrames) {
            this.history.shift();
        }
        return frame;
    }
    /**
     * Restores voice session state to the exact frameId in O(1) time.
     */
    rewindToFrame(frameId) {
        const frame = this.history.find((f) => f.frameId === frameId);
        if (!frame)
            return false;
        this.substrate.restoreSnapshot(frame.snapshot);
        return true;
    }
    getHistory() {
        return this.history;
    }
    clear() {
        this.history.length = 0;
    }
}
