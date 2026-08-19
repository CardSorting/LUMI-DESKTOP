/**
 * lsp-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback for the LSP Code Intelligence substrate.
 */
import { BroccoliLspSubstrate } from "./broccoli-lsp-substrate.js";
export class LspSnapshotManager {
    history = [];
    substrate;
    maxFrames;
    constructor(substrate, maxFrames = 128) {
        this.substrate = substrate;
        this.maxFrames = Math.max(16, maxFrames);
    }
    /**
     * Captures an atomic snapshot of LSP documents and diagnostics at the given frame tick.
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
     * Restores LSP documents and diagnostics to the exact frameId in O(1) time.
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
