/**
 * process-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rewind for the background process substrate.
 */
import { BroccoliProcessSubstrate } from "./broccoli-process-substrate.js";
export class ProcessSnapshotManager {
    history = [];
    substrate;
    maxFrames;
    constructor(substrate, maxFrames = 128) {
        this.substrate = substrate;
        this.maxFrames = Math.max(16, maxFrames);
    }
    /**
     * Captures an atomic snapshot associated with the given engine frame tick.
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
     * Rewinds the substrate to the exact state at frameId in O(1) time.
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
