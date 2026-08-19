/**
 * billing-usage-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for Dollar-Denominated Billing Usage Subsystem (Phase 132 / ADR-108 / Target #65).
 */
import { performance } from "node:perf_hooks";
export class BillingUsageSnapshotManager {
    substrate;
    snapshotStorage = new Map();
    frameSnapshots = new Map();
    static MAX_SNAPSHOTS = 100;
    constructor(substrate) {
        this.substrate = substrate;
    }
    takeSnapshot(snapshotId) {
        const snapshot = this.substrate.exportSnapshot();
        this.snapshotStorage.set(snapshotId, snapshot);
        return snapshot;
    }
    captureSnapshot(frameIndex) {
        const snapshot = this.substrate.exportSnapshot();
        this.frameSnapshots.set(frameIndex, snapshot);
        if (this.frameSnapshots.size > BillingUsageSnapshotManager.MAX_SNAPSHOTS) {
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
            const snapshot = this.snapshotStorage.get(snapshotIdOrSnapshot);
            if (!snapshot)
                return false;
            this.substrate.importSnapshot(snapshot);
            return true;
        }
        this.substrate.importSnapshot(snapshotIdOrSnapshot);
        return true;
    }
    deleteSnapshot(snapshotId) {
        return this.snapshotStorage.delete(snapshotId);
    }
    clearAllSnapshots() {
        this.snapshotStorage.clear();
        this.frameSnapshots.clear();
    }
    hasSnapshot(snapshotId) {
        return this.snapshotStorage.has(snapshotId);
    }
    getSnapshotCount() {
        return this.snapshotStorage.size + this.frameSnapshots.size;
    }
}
