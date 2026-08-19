/**
 * heredoc-terminal-snapshot-manager.ts
 *
 * Frame-perfect snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for Heredoc & Terminal Subsystem (Phase 110 / ADR-086 / Target #86).
 */
export class HeredocTerminalSnapshotManager {
    substrate;
    snapshots = new Map();
    frameSnapshots = new Map();
    maxSnapshots;
    constructor(substrate, maxSnapshots = 100) {
        this.substrate = substrate;
        this.maxSnapshots = maxSnapshots;
    }
    captureSnapshot(frameNumber) {
        const snapshot = this.substrate.exportSnapshot();
        const snapshotId = snapshot.snapshotId;
        if (frameNumber !== undefined) {
            this.frameSnapshots.set(frameNumber, snapshot);
            if (this.frameSnapshots.size > this.maxSnapshots) {
                const oldest = Math.min(...Array.from(this.frameSnapshots.keys()));
                this.frameSnapshots.delete(oldest);
            }
        }
        this.snapshots.set(snapshotId, snapshot);
        if (this.snapshots.size > this.maxSnapshots) {
            const first = this.snapshots.keys().next().value;
            if (first)
                this.snapshots.delete(first);
        }
        return snapshot;
    }
    takeSnapshot(snapshotId) {
        const snapshot = this.substrate.createSnapshot(snapshotId);
        this.snapshots.set(snapshotId, snapshot);
        return snapshot;
    }
    restoreSnapshot(snapshotId) {
        const snap = this.snapshots.get(snapshotId);
        if (!snap)
            return false;
        this.substrate.importSnapshot(snap);
        return true;
    }
    restoreFrameSnapshot(frameNumber) {
        const start = performance.now();
        const snap = this.frameSnapshots.get(frameNumber);
        if (!snap) {
            return { success: false, latencyMs: performance.now() - start };
        }
        this.substrate.importSnapshot(snap);
        return { success: true, latencyMs: performance.now() - start };
    }
    deleteSnapshot(snapshotId) {
        return this.snapshots.delete(snapshotId);
    }
    clearAllSnapshots() {
        this.snapshots.clear();
        this.frameSnapshots.clear();
    }
    hasSnapshot(snapshotId) {
        return this.snapshots.has(snapshotId);
    }
    getSnapshotCount() {
        return this.snapshots.size;
    }
}
