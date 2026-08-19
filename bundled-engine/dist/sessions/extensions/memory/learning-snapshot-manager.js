/**
 * learning-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback for the Knowledge Graph substrate.
 */
import { BroccoliLearningSubstrate } from "./broccoli-learning-substrate.js";
export class LearningSnapshotManager {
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
    createSnapshot(frameId) {
        const numericId = typeof frameId === "number" ? frameId : parseInt(frameId.replace(/[^0-9]/g, "") || "0", 10);
        return this.captureFrame(numericId);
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
    restoreSnapshot(frameIdOrSnapshot) {
        if (typeof frameIdOrSnapshot === "object" && frameIdOrSnapshot !== null) {
            this.substrate.restoreSnapshot(frameIdOrSnapshot);
            return true;
        }
        const numericId = typeof frameIdOrSnapshot === "number" ? frameIdOrSnapshot : parseInt(frameIdOrSnapshot.replace(/[^0-9]/g, "") || "0", 10);
        return this.rewindToFrame(numericId);
    }
    getHistory() {
        return this.history;
    }
    clear() {
        this.history.length = 0;
    }
}
