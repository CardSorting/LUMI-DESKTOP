/**
 * deadline-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for Unified Deadline & ESTOP Subsystem (Phase 125 / ADR-101 / Target #58).
 */
export class DeadlineSnapshotManager {
    substrate;
    snapshotStorage = new Map();
    constructor(substrate) {
        this.substrate = substrate;
    }
    takeSnapshot(snapshotId) {
        const id = String(snapshotId);
        const snapshot = this.substrate.createSnapshot(id);
        this.snapshotStorage.set(id, snapshot);
        return snapshot;
    }
    createSnapshot(snapshotId) {
        return this.takeSnapshot(snapshotId);
    }
    restoreSnapshot(snapshotOrId) {
        if (typeof snapshotOrId === "object" && snapshotOrId !== null) {
            this.substrate.restoreSnapshot(snapshotOrId);
            return true;
        }
        const id = String(snapshotOrId);
        const snapshot = this.snapshotStorage.get(id);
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
    }
    hasSnapshot(snapshotId) {
        return this.snapshotStorage.has(snapshotId);
    }
    getSnapshotCount() {
        return this.snapshotStorage.size;
    }
}
