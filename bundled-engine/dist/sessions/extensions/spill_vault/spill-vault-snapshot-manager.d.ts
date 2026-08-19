/**
 * spill-vault-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for Spill-Safe File Vault and Turn Budget Governor Subsystem (Phase 117 / ADR-093 / Target #50).
 */
import type { BroccoliSpillVaultSubstrate } from "./broccoli-spill-vault-substrate.js";
import type { SpillVaultWorkspaceSnapshot } from "../../../core/contracts/spill-vault.contracts.js";
export declare class SpillVaultSnapshotManager {
    private readonly substrate;
    private readonly snapshotStorage;
    constructor(substrate: BroccoliSpillVaultSubstrate);
    takeSnapshot(snapshotId: string): SpillVaultWorkspaceSnapshot;
    restoreSnapshot(snapshotId: string): boolean;
    deleteSnapshot(snapshotId: string): boolean;
    clearAllSnapshots(): void;
    hasSnapshot(snapshotId: string): boolean;
    getSnapshotCount(): number;
}
