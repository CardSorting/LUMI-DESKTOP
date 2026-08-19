/**
 * broccoli-spill-vault-substrate.ts
 *
 * In-memory Broccolidb repository storing persisted tool results,
 * session-isolated spill registries, and aggregate budget metrics (Phase 117 / ADR-093 / Target #50).
 */
import type { PersistedResultDescriptor, SpillVaultMetrics, SpillVaultWorkspaceSnapshot } from "../../../core/contracts/spill-vault.contracts.js";
export declare class BroccoliSpillVaultSubstrate {
    private readonly persistedStore;
    private readonly sessionIndex;
    private totalBytesSpilled;
    private totalTurnBudgetEnforcements;
    registerPersistedResult(desc: PersistedResultDescriptor): void;
    getPersistedResult(resultId: string): PersistedResultDescriptor | undefined;
    hasPersistedResult(resultId: string): boolean;
    listSessionResults(sessionId: string): readonly PersistedResultDescriptor[];
    listAllResults(): readonly PersistedResultDescriptor[];
    recordBudgetEnforcement(): void;
    getMetrics(): SpillVaultMetrics;
    createSnapshot(snapshotId: string): SpillVaultWorkspaceSnapshot;
    restoreSnapshot(snapshot: SpillVaultWorkspaceSnapshot): void;
    clear(): void;
}
