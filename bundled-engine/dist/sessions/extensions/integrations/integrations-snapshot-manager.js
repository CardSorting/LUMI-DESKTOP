/**
 * integrations-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback (< 0.05 ms SLA)
 * for the Enterprise Integrations Hub Subsystem (Phase 96 / ADR-126 / Target #72).
 */
import { performance } from "node:perf_hooks";
export class IntegrationsSnapshotManager {
    substrate;
    frameSnapshots = new Map();
    namedSnapshots = new Map();
    static MAX_SNAPSHOTS = 100;
    constructor(substrate) {
        this.substrate = substrate;
    }
    captureSnapshot(frameIndex) {
        const snapshot = this.substrate.exportSnapshot();
        this.frameSnapshots.set(frameIndex, snapshot);
        if (this.frameSnapshots.size > IntegrationsSnapshotManager.MAX_SNAPSHOTS) {
            const oldestKey = Array.from(this.frameSnapshots.keys()).sort((a, b) => a - b)[0];
            this.frameSnapshots.delete(oldestKey);
        }
        return snapshot;
    }
    captureFrame(frameIndex) {
        this.captureSnapshot(frameIndex);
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
    rewindToFrame(frameIndex) {
        const res = this.restoreFrameSnapshot(frameIndex);
        return res.success;
    }
    takeSnapshot(name) {
        const snap = this.substrate.exportSnapshot();
        this.namedSnapshots.set(name, snap);
        return snap;
    }
    restoreSnapshot(name) {
        const snap = this.namedSnapshots.get(name);
        if (!snap)
            return false;
        this.substrate.importSnapshot(snap);
        return true;
    }
    getSnapshot(frameIndex) {
        return this.frameSnapshots.get(frameIndex);
    }
    clear() {
        this.frameSnapshots.clear();
        this.namedSnapshots.clear();
    }
}
