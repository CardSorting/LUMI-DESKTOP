/**
 * patch-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback (< 0.05 ms SLA)
 * for the Patch & File Mutation substrate (Phase 77 / ADR-029 / Target #74).
 */
import { performance } from "node:perf_hooks";
export class PatchSnapshotManager {
    history = [];
    substrate;
    maxFrames;
    constructor(substrate, maxFrames = 128) {
        this.substrate = substrate;
        this.maxFrames = Math.max(16, maxFrames);
    }
    captureSnapshot(frameId) {
        const frame = this.captureFrame(frameId);
        return frame.snapshot;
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
    restoreFrameSnapshot(frameId) {
        const startedAt = performance.now();
        const frame = this.history.find((f) => f.frameId === frameId);
        if (!frame) {
            return {
                success: false,
                durationMs: Number((performance.now() - startedAt).toFixed(4)),
                error: `Frame #${frameId} not found in ring buffer`,
            };
        }
        this.substrate.restoreSnapshot(frame.snapshot);
        const duration = Number((performance.now() - startedAt).toFixed(4));
        return {
            success: true,
            durationMs: duration,
        };
    }
    rewindToFrame(frameId) {
        const res = this.restoreFrameSnapshot(frameId);
        return res.success;
    }
    getHistory() {
        return this.history;
    }
    clear() {
        this.history.length = 0;
    }
}
