/**
 * transcription-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for Speech-to-Text Transcription Subsystem (Phase 124 / ADR-100 / Target #57).
 */
export class TranscriptionSnapshotManager {
    substrate;
    snapshotStorage = new Map();
    constructor(substrate) {
        this.substrate = substrate;
    }
    takeSnapshot(snapshotId) {
        const snapshot = this.substrate.createSnapshot(snapshotId);
        this.snapshotStorage.set(snapshotId, snapshot);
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
