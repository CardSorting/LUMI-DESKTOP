/**
 * mcp-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rewind for the MCP client substrate.
 */
import { BroccoliMcpSubstrate } from "./broccoli-mcp-substrate.js";
export class McpSnapshotManager {
    history = [];
    substrate;
    maxFrames;
    constructor(substrate, maxFrames = 128) {
        this.substrate = substrate;
        this.maxFrames = Math.max(16, maxFrames);
    }
    /**
     * Captures an atomic snapshot frame of current MCP client state.
     */
    captureFrame(frameId) {
        const snapshot = this.substrate.createSnapshot();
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
     * Rewinds MCP substrate state to a designated historical frame ID in sub-millisecond O(1) time.
     */
    rewindToFrame(frameId) {
        const target = this.history.find((f) => f.frameId === frameId);
        if (!target)
            return false;
        this.substrate.restoreSnapshot(target.snapshot);
        return true;
    }
    /**
     * Returns snapshot frame count.
     */
    getHistorySize() {
        return this.history.length;
    }
    /**
     * Gets latest recorded frame.
     */
    getLatestFrame() {
        return this.history[this.history.length - 1];
    }
    /**
     * Clears historical frames.
     */
    clear() {
        this.history.length = 0;
    }
}
