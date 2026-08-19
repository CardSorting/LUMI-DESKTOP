/**
 * context-breakdown-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for Context Window Token Composition Breakdown Subsystem (Phase 127 / ADR-103 / Target #60).
 */
import type { BroccoliContextBreakdownSubstrate } from "./broccoli-context-breakdown-substrate.js";
import type { ContextBreakdownWorkspaceSnapshot } from "../../../core/contracts/context-breakdown.contracts.js";
export declare class ContextBreakdownSnapshotManager {
    private readonly substrate;
    private readonly snapshotStorage;
    constructor(substrate: BroccoliContextBreakdownSubstrate);
    takeSnapshot(snapshotId: string): ContextBreakdownWorkspaceSnapshot;
    restoreSnapshot(snapshotId: string): boolean;
    deleteSnapshot(snapshotId: string): boolean;
    clearAllSnapshots(): void;
    hasSnapshot(snapshotId: string): boolean;
    getSnapshotCount(): number;
}
