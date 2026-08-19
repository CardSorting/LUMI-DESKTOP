/**
 * title-insights-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback
 * for Title Generation & Conversation Insights Substrate (< 0.05 ms SLA) (Target #42 / Phase 109 / ADR-085).
 */
import { performance } from "node:perf_hooks";
export class TitleInsightsSnapshotManager {
    snapshots = new Map();
    frameSnapshots = new Map();
    substrate;
    static MAX_SNAPSHOTS = 100;
    constructor(substrate) {
        this.substrate = substrate;
    }
    takeSnapshot(snapshotId) {
        const snapshot = this.substrate.exportSnapshot();
        this.snapshots.set(snapshotId, snapshot);
        return snapshot;
    }
    captureSnapshot(frameIndex) {
        const snapshot = this.substrate.exportSnapshot();
        this.frameSnapshots.set(frameIndex, snapshot);
        if (this.frameSnapshots.size > TitleInsightsSnapshotManager.MAX_SNAPSHOTS) {
            const oldestKey = Array.from(this.frameSnapshots.keys()).sort((a, b) => a - b)[0];
            this.frameSnapshots.delete(oldestKey);
        }
        return snapshot;
    }
    restoreFrameSnapshot(frameIndex) {
        const startedAt = performance.now();
        const snapshot = this.frameSnapshots.get(frameIndex);
        if (!snapshot) {
            return {
                success: false,
                durationMs: Number((performance.now() - startedAt).toFixed(4)),
                error: `Frame snapshot #${frameIndex} not found in ring buffer`,
            };
        }
        this.substrate.importSnapshot(snapshot);
        const duration = Number((performance.now() - startedAt).toFixed(4));
        return {
            success: true,
            durationMs: duration,
        };
    }
    restoreSnapshot(snapshotIdOrSnapshot) {
        if (typeof snapshotIdOrSnapshot === "string") {
            const snapshot = this.snapshots.get(snapshotIdOrSnapshot);
            if (!snapshot)
                return false;
            this.substrate.importSnapshot(snapshot);
            return true;
        }
        this.substrate.importSnapshot(snapshotIdOrSnapshot);
        return true;
    }
    deleteSnapshot(snapshotId) {
        return this.snapshots.delete(snapshotId);
    }
    hasSnapshot(snapshotId) {
        return this.snapshots.has(snapshotId);
    }
    getSnapshotCount() {
        return this.snapshots.size + this.frameSnapshots.size;
    }
    clearAllSnapshots() {
        this.snapshots.clear();
        this.frameSnapshots.clear();
    }
}
