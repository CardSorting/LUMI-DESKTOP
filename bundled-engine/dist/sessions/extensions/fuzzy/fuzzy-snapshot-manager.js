/**
 * fuzzy-snapshot-manager.ts
 *
 * Frame-perfect binary snapshots and instant O(1) state rollback for the
 * fuzzy matching substrate (Phase 103 / ADR-057).
 */
import { BroccoliFuzzySubstrate } from "./broccoli-fuzzy-substrate.js";
export class FuzzySnapshotManager {
    substrate;
    snapshots;
    constructor(substrate) {
        this.substrate = substrate;
        this.snapshots = new Map();
    }
    captureFrame(frameId) {
        const snap = this.substrate.toSnapshot();
        this.snapshots.set(frameId, snap);
        return snap;
    }
    rewindToFrame(frameId) {
        const snap = this.snapshots.get(frameId);
        if (!snap)
            return false;
        this.substrate.restoreSnapshot(snap);
        return true;
    }
    clearSnapshots() {
        this.snapshots.clear();
    }
    getSnapshotCount() {
        return this.snapshots.size;
    }
}
