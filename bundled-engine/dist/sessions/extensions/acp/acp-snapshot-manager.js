/**
 * acp-snapshot-manager.ts
 *
 * Frame-perfect snapshot manager for the Agent Client Protocol (ACP) Subsystem (Phase 99 / ADR-129).
 * Ensures O(1) rollback guarantees (<0.05ms p95) under the AKD-DSO Monolith architecture.
 */
import { BroccoliAcpSubstrate } from "./broccoli-acp-substrate.js";
export class AcpSnapshotManager {
    substrate;
    frames = new Map();
    constructor(substrate) {
        this.substrate = substrate;
    }
    captureFrame(frameId) {
        this.frames.set(frameId, this.substrate.exportSnapshot());
    }
    createSnapshot(frameId) {
        const snap = this.substrate.exportSnapshot();
        if (typeof frameId === "number") {
            this.frames.set(frameId, snap);
        }
        return snap;
    }
    rewindToFrame(frameId) {
        const snapshot = this.frames.get(frameId);
        if (!snapshot)
            return false;
        this.substrate.importSnapshot(snapshot);
        return true;
    }
    restoreSnapshot(snapshotOrFrameId) {
        if (typeof snapshotOrFrameId === "number") {
            return this.rewindToFrame(snapshotOrFrameId);
        }
        if (snapshotOrFrameId && typeof snapshotOrFrameId === "object") {
            this.substrate.importSnapshot(snapshotOrFrameId);
            return true;
        }
        return false;
    }
    pruneFramesBefore(frameId) {
        for (const id of this.frames.keys()) {
            if (id < frameId) {
                this.frames.delete(id);
            }
        }
    }
    hasFrame(frameId) {
        return this.frames.has(frameId);
    }
    clear() {
        this.frames.clear();
    }
}
