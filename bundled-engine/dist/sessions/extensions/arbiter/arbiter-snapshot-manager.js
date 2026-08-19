/**
 * arbiter-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rewind for the Security Arbiter substrate.
 */
import { BroccoliArbiterSubstrate } from "./broccoli-arbiter-substrate.js";
export class ArbiterSnapshotManager {
    history = [];
    substrate;
    maxFrames;
    constructor(substrate, maxFrames = 128) {
        this.substrate = substrate;
        this.maxFrames = Math.max(16, maxFrames);
    }
    /**
     * Captures an atomic snapshot associated with the given engine frame tick.
     */
    captureFrame(frameId, ledger) {
        const sessionHashes = ledger ? ledger.getSessionGrants() : [];
        const snapshot = this.substrate.captureSnapshot(sessionHashes);
        const frame = {
            frameId,
            timestamp: Date.now(),
            snapshot,
        };
        this.history.push(frame);
        if (this.history.length > this.maxFrames) {
            this.history.shift();
        }
        return frame;
    }
    /**
     * Rewinds the substrate and ledger to the exact state at frameId in O(1) time.
     */
    rewindToFrame(frameId, ledger) {
        const frame = this.history.find((f) => f.frameId === frameId);
        if (!frame)
            return false;
        this.substrate.restoreSnapshot(frame.snapshot);
        if (ledger) {
            ledger.clearSessionGrants();
            for (const hash of frame.snapshot.sessionAllowlistHashes) {
                ledger.grantSessionAllow(hash);
            }
        }
        return true;
    }
    getHistory() {
        return this.history;
    }
    clear() {
        this.history.length = 0;
    }
}
