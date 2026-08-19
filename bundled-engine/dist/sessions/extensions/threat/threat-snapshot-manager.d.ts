/**
 * threat-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback for Threat Firewall (Phase 86 / ADR-038).
 */
import type { ThreatWorkspaceSnapshot } from "../../../core/contracts/threat.contracts.js";
import { BroccoliThreatSubstrate } from "./broccoli-threat-substrate.js";
export declare class ThreatSnapshotManager {
    private substrate;
    private snapshots;
    constructor(substrate: BroccoliThreatSubstrate);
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
    getSnapshot(frameIndex: number): ThreatWorkspaceSnapshot | undefined;
    /**
     * Clears all cached frame snapshots.
     */
    clear(): void;
}
