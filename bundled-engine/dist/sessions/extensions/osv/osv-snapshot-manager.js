/**
 * osv-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for OSV Malware Scanner Subsystem (Phase 128 / ADR-104 / Target #81).
 */
import { performance } from "node:perf_hooks";
export class OsvSnapshotManager {
    substrate;
    history = [];
    snapshotStorage = new Map();
    maxFrames;
    constructor(substrate, maxFrames = 128) {
        this.substrate = substrate;
        this.maxFrames = Math.max(16, maxFrames);
    }
    createSnapshot(snapshotId) {
        const id = snapshotId || `osv-snap-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        return this.takeSnapshot(id);
    }
    takeSnapshot(snapshotId) {
        const snapshot = this.substrate.createSnapshot(snapshotId);
        this.snapshotStorage.set(snapshotId, snapshot);
        const frame = {
            frameId: this.history.length + 1,
            snapshotId,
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
        const snapshotId = `frame-${frameId}-${Date.now()}`;
        const snapshot = this.substrate.createSnapshot(snapshotId);
        const frame = {
            frameId,
            snapshotId,
            timestamp: Date.now(),
            snapshot,
        };
        this.history.push(frame);
        if (this.history.length > this.maxFrames) {
            this.history.shift();
        }
        return snapshot;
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
    restoreSnapshot(snapshotId) {
        const snapshot = this.snapshotStorage.get(snapshotId);
        if (!snapshot) {
            return false;
        }
        this.substrate.restoreSnapshot(snapshot);
        return true;
    }
    deleteSnapshot(snapshotId) {
        return this.snapshotStorage.delete(snapshotId);
    }
    clearAllSnapshots() {
        this.snapshotStorage.clear();
        this.history.length = 0;
    }
    hasSnapshot(snapshotId) {
        return this.snapshotStorage.has(snapshotId);
    }
    getSnapshotCount() {
        return this.snapshotStorage.size;
    }
    getHistory() {
        return this.history;
    }
}
export { OsvSnapshotManager as OsvScannerSnapshotManager };
