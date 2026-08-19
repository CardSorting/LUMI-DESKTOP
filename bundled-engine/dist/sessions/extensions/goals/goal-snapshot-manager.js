/**
 * Frame-Perfect Snapshot Manager for Goal Subsystem
 * Subsystem: Target #74 / ADR-117
 */
import { BroccoliGoalSubstrate } from "./broccoli-goal-substrate.js";
export class GoalSnapshotManager {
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
    captureSnapshot(snapshotId) {
        return this.createSnapshot(snapshotId);
    }
    captureFrame(frameId) {
        const snap = this.substrate.createStateSnapshot();
        this.snapshots.set(`frame_${frameId}`, snap);
    }
    rewindToFrame(frameId) {
        const snap = this.snapshots.get(`frame_${frameId}`);
        if (!snap)
            return false;
        this.substrate.restoreStateSnapshot(snap);
        return true;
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
