/**
 * SnapshotStorageIndex.
 * Absorbed from packages/server/src/snapshots.ts (Pass 38 / ADR-012).
 *
 * Stores and indexes GameStateSnapshot objects by session ID and frame index.
 */
export class SnapshotStorageIndex {
    snapshots = new Map();
    saveSnapshot(snapshot) {
        this.snapshots.set(snapshot.snapshotId, snapshot);
    }
    getSnapshot(snapshotId) {
        return this.snapshots.get(snapshotId);
    }
    listSnapshotsForSession(sessionId) {
        return Array.from(this.snapshots.values())
            .filter((s) => s.snapshotId.includes(sessionId))
            .map((s) => ({
            snapshotId: s.snapshotId,
            sessionId,
            frameIndex: s.frameIndex,
            createdAt: s.timestamp,
        }));
    }
}
