/**
 * deadline-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for Unified Deadline & ESTOP Subsystem (Phase 125 / ADR-101 / Target #58).
 */
import type { BroccoliDeadlineSubstrate } from "./broccoli-deadline-substrate.js";
import type { DeadlineWorkspaceSnapshot } from "../../../core/contracts/deadline.contracts.js";
export declare class DeadlineSnapshotManager {
    private readonly substrate;
    private readonly snapshotStorage;
    constructor(substrate: BroccoliDeadlineSubstrate);
    takeSnapshot(snapshotId: string | number): DeadlineWorkspaceSnapshot;
    createSnapshot(snapshotId: string | number): DeadlineWorkspaceSnapshot;
    restoreSnapshot(snapshotOrId: string | number | DeadlineWorkspaceSnapshot): boolean;
    deleteSnapshot(snapshotId: string): boolean;
    clearAllSnapshots(): void;
    hasSnapshot(snapshotId: string): boolean;
    getSnapshotCount(): number;
}
