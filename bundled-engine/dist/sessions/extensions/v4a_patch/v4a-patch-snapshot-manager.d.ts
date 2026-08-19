/**
 * v4a-patch-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for V4A Multi-File Patch Parser & Working Diff Subsystem (Phase 119 / ADR-095 / Target #52).
 */
import type { BroccoliV4aPatchSubstrate } from "./broccoli-v4a-patch-substrate.js";
import type { V4aPatchWorkspaceSnapshot } from "../../../core/contracts/v4a-patch.contracts.js";
export declare class V4aPatchSnapshotManager {
    private readonly substrate;
    private readonly snapshotStorage;
    constructor(substrate: BroccoliV4aPatchSubstrate);
    takeSnapshot(snapshotId: string): V4aPatchWorkspaceSnapshot;
    restoreSnapshot(snapshotId: string): boolean;
    deleteSnapshot(snapshotId: string): boolean;
    clearAllSnapshots(): void;
    hasSnapshot(snapshotId: string): boolean;
    getSnapshotCount(): number;
}
