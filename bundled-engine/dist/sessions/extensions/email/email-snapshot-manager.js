/**
 * email-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback for the Native Email Subsystem (Phase 93 / ADR-123).
 */
import { BroccoliEmailSubstrate } from "./broccoli-email-substrate.js";
export class EmailSnapshotManager {
    substrate;
    snapshots;
    constructor(substrate) {
        this.substrate = substrate;
        this.snapshots = new Map();
    }
    captureFrame(frameIndex) {
        const snapshot = this.substrate.exportSnapshot();
        this.snapshots.set(frameIndex, snapshot);
    }
    createSnapshot(frameIndex) {
        const snapshot = this.substrate.exportSnapshot();
        this.snapshots.set(frameIndex, snapshot);
        return snapshot;
    }
    rewindToFrame(frameIndex) {
        const snapshot = this.snapshots.get(frameIndex);
        if (!snapshot) {
            return false;
        }
        this.substrate.importSnapshot(snapshot);
        // Prune subsequent frame snapshots
        const keys = Array.from(this.snapshots.keys());
        for (let i = 0; i < keys.length; i++) {
            const key = keys[i];
            if (key > frameIndex) {
                this.snapshots.delete(key);
            }
        }
        return true;
    }
    restoreSnapshot(frameIndex) {
        return this.rewindToFrame(frameIndex);
    }
    getSnapshot(frameIndex) {
        return this.snapshots.get(frameIndex);
    }
    clear() {
        this.snapshots.clear();
    }
}
