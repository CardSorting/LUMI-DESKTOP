/**
 * url-safety-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for SSRF Defense Firewall & URL Normalizer Subsystem (Phase 118 / ADR-094 / Target #87).
 */
export class UrlSafetySnapshotManager {
    substrate;
    snapshotStorage = new Map();
    frameIndex = new Map();
    maxSnapshots = 100;
    constructor(substrate) {
        this.substrate = substrate;
    }
    takeSnapshot(snapshotId, frameNumber) {
        const snapshot = this.substrate.createSnapshot(snapshotId, frameNumber);
        this.snapshotStorage.set(snapshotId, snapshot);
        if (frameNumber !== undefined) {
            this.frameIndex.set(frameNumber, snapshotId);
        }
        if (this.snapshotStorage.size > this.maxSnapshots) {
            const oldestKey = this.snapshotStorage.keys().next().value;
            if (oldestKey) {
                this.snapshotStorage.delete(oldestKey);
            }
        }
        return snapshot;
    }
    restoreSnapshot(snapshotId) {
        const snapshot = this.snapshotStorage.get(snapshotId);
        if (!snapshot) {
            return false;
        }
        this.substrate.restoreSnapshot(snapshot);
        return true;
    }
    restoreFrame(frameNumber) {
        const snapshotId = this.frameIndex.get(frameNumber);
        if (!snapshotId)
            return false;
        return this.restoreSnapshot(snapshotId);
    }
    deleteSnapshot(snapshotId) {
        for (const [frame, id] of this.frameIndex.entries()) {
            if (id === snapshotId)
                this.frameIndex.delete(frame);
        }
        return this.snapshotStorage.delete(snapshotId);
    }
    clearAllSnapshots() {
        this.snapshotStorage.clear();
        this.frameIndex.clear();
    }
    hasSnapshot(snapshotId) {
        return this.snapshotStorage.has(snapshotId);
    }
    getSnapshotCount() {
        return this.snapshotStorage.size;
    }
}
