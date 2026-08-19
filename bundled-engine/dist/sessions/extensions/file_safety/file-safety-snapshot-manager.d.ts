/**
 * file-safety-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for File Safety & Path Firewall Subsystem (Phase 126 / ADR-102 / Target #59).
 */
import type { BroccoliFileSafetySubstrate } from "./broccoli-file-safety-substrate.js";
import type { FileSafetyWorkspaceSnapshot } from "../../../core/contracts/file-safety.contracts.js";
export declare class FileSafetySnapshotManager {
    private readonly substrate;
    private readonly snapshotStorage;
    constructor(substrate: BroccoliFileSafetySubstrate);
    takeSnapshot(snapshotId: string): FileSafetyWorkspaceSnapshot;
    restoreSnapshot(snapshotId: string): boolean;
    deleteSnapshot(snapshotId: string): boolean;
    clearAllSnapshots(): void;
    hasSnapshot(snapshotId: string): boolean;
    getSnapshotCount(): number;
}
