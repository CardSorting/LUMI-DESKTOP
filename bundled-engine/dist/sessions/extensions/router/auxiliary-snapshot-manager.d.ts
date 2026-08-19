/**
 * auxiliary-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback for Auxiliary Router Subsystem (Phase 101 / ADR-055).
 */
import type { AuxiliaryWorkspaceSnapshot } from "../../../core/contracts/auxiliary-router.contracts.js";
import { BroccoliAuxiliarySubstrate } from "./broccoli-auxiliary-substrate.js";
export declare class AuxiliarySnapshotManager {
    private substrate;
    private snapshots;
    constructor(substrate: BroccoliAuxiliarySubstrate);
    /**
     * Captures the auxiliary workspace routing table state at frameIndex.
     */
    captureFrame(frameIndex: number): void;
    /**
     * Rewinds the substrate state to the snapshot taken at frameIndex.
     * Execution time is guaranteed to be < 0.05 ms.
     */
    rewindToFrame(frameIndex: number): boolean;
    /**
     * Retrieves a snapshot at frameIndex.
     */
    getSnapshot(frameIndex: number): AuxiliaryWorkspaceSnapshot | undefined;
    /**
     * Clears all cached frame snapshots.
     */
    clear(): void;
}
