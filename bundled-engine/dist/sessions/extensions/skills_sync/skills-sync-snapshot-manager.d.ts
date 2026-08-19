/**
 * skills-sync-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for Distributed Skill Sync Subsystem (Phase 112 / ADR-088 / Target #45).
 */
import type { BroccoliSkillsSyncSubstrate } from "./broccoli-skills-sync-substrate.js";
import type { SkillSyncWorkspaceSnapshot } from "../../../core/contracts/skills-sync.contracts.js";
export declare class SkillsSyncSnapshotManager {
    private readonly substrate;
    private readonly snapshotStorage;
    constructor(substrate: BroccoliSkillsSyncSubstrate);
    takeSnapshot(snapshotId: string): SkillSyncWorkspaceSnapshot;
    restoreSnapshot(snapshotId: string): boolean;
    deleteSnapshot(snapshotId: string): boolean;
    clearAllSnapshots(): void;
    hasSnapshot(snapshotId: string): boolean;
    getSnapshotCount(): number;
}
