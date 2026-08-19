/**
 * redaction-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback for Secret Redaction Subsystem (Phase 95 / ADR-047).
 */
import type { SecretRedactionWorkspaceSnapshot } from "../../../core/contracts/secret-redaction.contracts.js";
import { BroccoliRedactionSubstrate } from "./broccoli-redaction-substrate.js";
export declare class RedactionSnapshotManager {
    private substrate;
    private snapshots;
    constructor(substrate: BroccoliRedactionSubstrate);
    /**
     * Captures the state at a specific frame index.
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
    getSnapshot(frameIndex: number): SecretRedactionWorkspaceSnapshot | undefined;
    /**
     * Clears all cached frame snapshots.
     */
    clear(): void;
}
