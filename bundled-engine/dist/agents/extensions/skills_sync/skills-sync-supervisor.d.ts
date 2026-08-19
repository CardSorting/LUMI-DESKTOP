/**
 * skills-sync-supervisor.ts
 *
 * Master supervisor coordinating distributed skill sync lifecycles (push, pull,
 * status, conflict resolution, provenance inspection, and manifest governance)
 * (Phase 112 / ADR-088 / Target #45).
 */
import type { BroccoliSkillsSyncSubstrate } from "../../../sessions/extensions/skills_sync/broccoli-skills-sync-substrate.js";
import type { DeterministicSkillsSyncClient } from "./deterministic-skills-sync-client.js";
import type { SkillSyncPushResult, SkillSyncPullResult, SkillSyncProvenanceReport, ConflictResolutionChoice } from "../../../core/contracts/skills-sync.contracts.js";
export declare class SkillsSyncSupervisor {
    private readonly substrate;
    private readonly syncClient;
    private readonly owner;
    constructor(substrate: BroccoliSkillsSyncSubstrate, syncClient: DeterministicSkillsSyncClient, owner?: string);
    /**
     * Push local skills to the sync plane with atomic CAS head verification.
     */
    push(params: {
        author: string;
        message: string;
        localSkills: Record<string, string>;
        force?: boolean;
    }): SkillSyncPushResult;
    /**
     * Pull remote skill updates and perform automatic 3-way merge.
     */
    pull(params: {
        remoteSkills: Record<string, string>;
        localSkills: Record<string, string>;
    }): SkillSyncPullResult;
    /**
     * Get synchronization status overview.
     */
    getStatus(localSkills: Record<string, string>): {
        owner: string;
        refPath: string;
        currentHead: string | undefined;
        totalLocalSkills: number;
        syncedSkillsCount: number;
        modifiedSkillsCount: number;
        activeConflictsCount: number;
        conflicts: readonly import("../../../core/contracts/skills-sync.contracts.js").SkillThreeWayMergeConflict[];
        manifest: import("../../../core/contracts/skills-sync.contracts.js").SkillSyncManifest;
    };
    /**
     * Resolve active merge conflict.
     */
    resolveConflict(skillName: string, filePath: string, choice: ConflictResolutionChoice, unionContent?: string): {
        success: boolean;
        message: string;
    };
    /**
     * Inspect provenance and origin hash status of a skill.
     */
    inspectProvenance(skillName: string, content: string): SkillSyncProvenanceReport;
    /**
     * Toggle sync opt-in for a specific skill.
     */
    toggleOptIn(skillName: string, enabled: boolean): boolean;
    getMetrics(): {
        totalObjects: number;
        totalRefs: number;
        manifestSkillsCount: number;
        activeConflictsCount: number;
        totalPushes: number;
        totalPulls: number;
        totalMerges: number;
    };
}
