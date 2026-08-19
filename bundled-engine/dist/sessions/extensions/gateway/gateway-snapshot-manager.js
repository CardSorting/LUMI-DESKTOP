/**
 * gateway-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback for the Native Gateway Subsystem (Phase 94 / ADR-124).
 */
import { BroccoliGatewaySubstrate } from "./broccoli-gateway-substrate.js";
import { GatewayDeliveryLedger } from "./gateway-delivery-ledger.js";
export class GatewaySnapshotManager {
    substrate;
    ledger;
    snapshots;
    constructor(substrate, ledger) {
        this.substrate = substrate;
        this.ledger = ledger;
        this.snapshots = new Map();
    }
    captureFrame(frameIndex) {
        const snapshot = this.substrate.exportSnapshot();
        this.snapshots.set(frameIndex, snapshot);
    }
    createSnapshot(frameIndex) {
        this.captureFrame(frameIndex);
        const snap = this.substrate.exportSnapshot();
        return {
            channels: this.substrate.listChannels(),
            totalInbound: snap.totalInbound,
            totalOutbound: snap.totalOutbound,
            timestampMs: snap.timestamp,
        };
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
    restoreSnapshot(snapshot) {
        if ("channels" in snapshot) {
            this.substrate.clear();
            for (const ch of snapshot.channels) {
                this.substrate.registerChannel(ch);
            }
        }
        else {
            this.substrate.importSnapshot(snapshot);
        }
    }
    getSnapshot(frameIndex) {
        return this.snapshots.get(frameIndex);
    }
    clear() {
        this.snapshots.clear();
    }
}
