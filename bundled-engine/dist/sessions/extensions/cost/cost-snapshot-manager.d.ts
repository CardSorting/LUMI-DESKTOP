/**
 * cost-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback for Cost Governance Subsystem (Phase 90 / ADR-042).
 */
import type { CostGovernanceWorkspaceSnapshot } from "../../../core/contracts/cost-governance.contracts.js";
import { BroccoliCostSubstrate } from "./broccoli-cost-substrate.js";
export declare class CostSnapshotManager {
    private substrate;
    private snapshots;
    constructor(substrate: BroccoliCostSubstrate);
    /**
     * Captures the state at a specific frame index.
     */
    captureFrame(frameIndex: number): void;
    createSnapshot(frameIndex: number | string): CostGovernanceWorkspaceSnapshot;
    /**
     * Rewinds the substrate state to the snapshot taken at frameIndex.
     * Execution time is guaranteed to be < 0.05 ms.
     */
    rewindToFrame(frameIndex: number): boolean;
    restoreSnapshot(frameIndexOrSnapshot: number | string | CostGovernanceWorkspaceSnapshot): boolean;
    /**
     * Retrieves a snapshot at frameIndex.
     */
    getSnapshot(frameIndex: number): CostGovernanceWorkspaceSnapshot | undefined;
    /**
     * Clears all cached frame snapshots.
     */
    clear(): void;
}
