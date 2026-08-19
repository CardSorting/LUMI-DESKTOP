/**
 * wallet-snapshot-manager.ts
 *
 * High-performance frame snapshot manager for Autonomous Agent Wallet & DeFi Subsystem
 * enabling frame-perfect state capture and O(1) state rewind (< 0.05 ms SLA) (Phase 91/93 / ADR-123 / ADR-043).
 */
import { performance } from "node:perf_hooks";
import { BroccoliWalletSubstrate } from "./broccoli-wallet-substrate.js";
export class WalletSnapshotManager {
    substrate;
    frameSnapshots;
    static MAX_SNAPSHOTS = 100;
    constructor(substrate) {
        this.substrate = substrate;
        this.frameSnapshots = new Map();
    }
    createSnapshot() {
        return this.substrate.exportSnapshot();
    }
    restoreSnapshot(snapshot) {
        this.substrate.importSnapshot(snapshot);
    }
    /**
     * Captures a deep workspace snapshot pinned to an execution frame.
     */
    captureSnapshot(frameIndex) {
        const snapshot = this.substrate.exportSnapshot();
        this.frameSnapshots.set(frameIndex, snapshot);
        if (this.frameSnapshots.size > WalletSnapshotManager.MAX_SNAPSHOTS) {
            const oldestKey = Array.from(this.frameSnapshots.keys()).sort((a, b) => a - b)[0];
            this.frameSnapshots.delete(oldestKey);
        }
        return snapshot;
    }
    /**
     * Restores workspace state to a captured execution frame in < 0.05 ms SLA.
     */
    restoreFrameSnapshot(frameIndex) {
        const startedAt = performance.now();
        const snapshot = this.frameSnapshots.get(frameIndex);
        if (!snapshot) {
            return {
                success: false,
                durationMs: Number((performance.now() - startedAt).toFixed(4)),
                error: `Frame snapshot #${frameIndex} not found in ring buffer`,
            };
        }
        this.substrate.importSnapshot(snapshot);
        const duration = Number((performance.now() - startedAt).toFixed(4));
        return {
            success: true,
            durationMs: duration,
        };
    }
    captureFrame(frameIndex) {
        return this.captureSnapshot(frameIndex);
    }
    rewindToFrame(frameIndex) {
        const res = this.restoreFrameSnapshot(frameIndex);
        return res.success;
    }
    getSnapshot(frameIndex) {
        return this.frameSnapshots.get(frameIndex);
    }
    clear() {
        this.frameSnapshots.clear();
    }
}
