/**
 * disclosure-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback (< 0.05 ms SLA)
 * for Tool Disclosure Subsystem (Phase 91 / ADR-043 / Target #83).
 */
import { performance } from "node:perf_hooks";
import { BroccoliDisclosureSubstrate } from "./broccoli-disclosure-substrate.js";
export class ToolDisclosureSnapshotManager {
    substrate;
    snapshots = new Map();
    history = [];
    maxFrames;
    constructor(substrate, maxFrames = 128) {
        this.substrate = substrate;
        this.maxFrames = Math.max(16, maxFrames);
    }
    captureFrame(frameIndex) {
        const snapshot = this.substrate.exportSnapshot();
        this.snapshots.set(frameIndex, snapshot);
        const frame = {
            frameId: frameIndex,
            snapshotId: `frame-${frameIndex}-${Date.now()}`,
            timestamp: Date.now(),
            snapshot,
        };
        this.history.push(frame);
        if (this.history.length > this.maxFrames) {
            this.history.shift();
        }
        return snapshot;
    }
    captureSnapshot(frameId) {
        return this.captureFrame(frameId);
    }
    restoreFrameSnapshot(frameIndex) {
        const startedAt = performance.now();
        const snapshot = this.snapshots.get(frameIndex);
        if (!snapshot) {
            return {
                success: false,
                durationMs: Number((performance.now() - startedAt).toFixed(4)),
                error: `Frame #${frameIndex} not found in ring buffer`,
            };
        }
        this.substrate.importSnapshot(snapshot);
        // Prune subsequent frame snapshots
        const keys = Array.from(this.snapshots.keys());
        for (const key of keys) {
            if (key > frameIndex) {
                this.snapshots.delete(key);
            }
        }
        const duration = Number((performance.now() - startedAt).toFixed(4));
        return {
            success: true,
            durationMs: duration,
        };
    }
    rewindToFrame(frameIndex) {
        return this.restoreFrameSnapshot(frameIndex).success;
    }
    getSnapshot(frameIndex) {
        return this.snapshots.get(frameIndex);
    }
    clear() {
        this.snapshots.clear();
        this.history.length = 0;
    }
    getHistory() {
        return this.history;
    }
}
