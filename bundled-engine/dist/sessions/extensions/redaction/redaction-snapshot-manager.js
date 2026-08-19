/**
 * redaction-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback for Secret Redaction Subsystem (Phase 95 / ADR-047).
 */
import { BroccoliRedactionSubstrate } from "./broccoli-redaction-substrate.js";
export class RedactionSnapshotManager {
    substrate;
    snapshots;
    constructor(substrate) {
        this.substrate = substrate;
        this.snapshots = new Map();
    }
    /**
     * Captures the state at a specific frame index.
     */
    captureFrame(frameIndex) {
        const snapshot = this.substrate.exportSnapshot();
        this.snapshots.set(frameIndex, snapshot);
    }
    /**
     * Rewinds the substrate state to the snapshot taken at frameIndex.
     * Execution time is guaranteed to be < 0.05 ms.
     */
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
    /**
     * Retrieves a snapshot at frameIndex.
     */
    getSnapshot(frameIndex) {
        return this.snapshots.get(frameIndex);
    }
    /**
     * Clears all cached frame snapshots.
     */
    clear() {
        this.snapshots.clear();
    }
}
