/**
 * billing-usage-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for Dollar-Denominated Billing Usage Subsystem (Phase 132 / ADR-108 / Target #65).
 */
import type { BroccoliBillingUsageSubstrate } from "./broccoli-billing-usage-substrate.js";
import type { BillingUsageWorkspaceSnapshot } from "../../../core/contracts/billing-usage.contracts.js";
export declare class BillingUsageSnapshotManager {
    private readonly substrate;
    private readonly snapshotStorage;
    private readonly frameSnapshots;
    private static readonly MAX_SNAPSHOTS;
    constructor(substrate: BroccoliBillingUsageSubstrate);
    takeSnapshot(snapshotId: string): BillingUsageWorkspaceSnapshot;
    captureSnapshot(frameIndex: number): BillingUsageWorkspaceSnapshot;
    restoreFrameSnapshot(frameIndex: number): {
        success: boolean;
        durationMs: number;
        error?: string;
    };
    restoreSnapshot(snapshotIdOrSnapshot: string | BillingUsageWorkspaceSnapshot): boolean;
    deleteSnapshot(snapshotId: string): boolean;
    clearAllSnapshots(): void;
    hasSnapshot(snapshotId: string): boolean;
    getSnapshotCount(): number;
}
