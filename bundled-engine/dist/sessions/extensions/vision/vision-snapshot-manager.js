/**
 * vision-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback for the Multimodal Vision Substrate.
 */
import { BroccoliVisionSubstrate } from "./broccoli-vision-substrate.js";
export class VisionSnapshotManager {
    history = [];
    substrate;
    maxFrames;
    constructor(substrate, maxFrames = 128) {
        this.substrate = substrate;
        this.maxFrames = Math.max(16, maxFrames);
    }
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
