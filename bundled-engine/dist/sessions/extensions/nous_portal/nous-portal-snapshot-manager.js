/**
 * Frame-Perfect Snapshot Manager for Native Nous Portal Subsystem
 * Subsystem: Target #73 / ADR-116
 */
import { BroccoliNousPortalSubstrate } from "./broccoli-nous-portal-substrate.js";
export class NousPortalSnapshotManager {
    substrate;
    snapshots = new Map();
    constructor(substrate) {
        this.substrate = substrate;
    }
    createSnapshot(snapshotId) {
        const snap = this.substrate.createStateSnapshot();
        this.snapshots.set(snapshotId, snap);
        return snap;
    }
    restoreSnapshot(snapshotId) {
        const snap = this.snapshots.get(snapshotId);
        if (!snap)
            return false;
        this.substrate.restoreStateSnapshot(snap);
        return true;
    }
    hasSnapshot(snapshotId) {
        return this.snapshots.has(snapshotId);
    }
    deleteSnapshot(snapshotId) {
        return this.snapshots.delete(snapshotId);
    }
    clear() {
        this.snapshots.clear();
    }
}
