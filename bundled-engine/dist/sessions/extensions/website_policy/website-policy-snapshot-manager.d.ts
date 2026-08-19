/**
 * website-policy-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for Website Access Policy Subsystem (Phase 120 / ADR-096 / Target #53).
 */
import type { BroccoliWebsitePolicySubstrate } from "./broccoli-website-policy-substrate.js";
import type { WebsitePolicyWorkspaceSnapshot } from "../../../core/contracts/website-policy.contracts.js";
export declare class WebsitePolicySnapshotManager {
    private readonly substrate;
    private readonly snapshotStorage;
    constructor(substrate: BroccoliWebsitePolicySubstrate);
    takeSnapshot(snapshotId: string): WebsitePolicyWorkspaceSnapshot;
    restoreSnapshot(snapshotId: string): boolean;
    deleteSnapshot(snapshotId: string): boolean;
    clearAllSnapshots(): void;
    hasSnapshot(snapshotId: string): boolean;
    getSnapshotCount(): number;
}
