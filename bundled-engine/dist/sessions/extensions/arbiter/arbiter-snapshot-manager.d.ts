/**
 * arbiter-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rewind for the Security Arbiter substrate.
 */
import type { ArbiterSessionSnapshot } from "../../../core/contracts/arbiter.contracts.js";
import { BroccoliArbiterSubstrate } from "./broccoli-arbiter-substrate.js";
import type { ApprovalHashLedger } from "../../../tooling/extensions/arbiter/approval-hash-ledger.js";
export interface ArbiterSnapshotFrame {
    readonly frameId: number;
    readonly timestamp: number;
    readonly snapshot: ArbiterSessionSnapshot;
}
export declare class ArbiterSnapshotManager {
    private readonly history;
    private readonly substrate;
    private readonly maxFrames;
    constructor(substrate: BroccoliArbiterSubstrate, maxFrames?: number);
    /**
     * Captures an atomic snapshot associated with the given engine frame tick.
     */
    captureFrame(frameId: number, ledger?: ApprovalHashLedger): ArbiterSnapshotFrame;
    /**
     * Rewinds the substrate and ledger to the exact state at frameId in O(1) time.
     */
    rewindToFrame(frameId: number, ledger?: ApprovalHashLedger): boolean;
    getHistory(): readonly ArbiterSnapshotFrame[];
    clear(): void;
}
