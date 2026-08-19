/**
 * broccoli-skills-sync-substrate.ts
 *
 * In-memory Broccolidb substrate repository maintaining content-addressed sync objects
 * (blobs, trees, commits), ref tables (refs/user/<owner>/HEAD), sync manifests, and
 * active merge conflict ledgers (Phase 112 / ADR-088 / Target #45).
 */
import { type SkillSyncObject, type SkillSyncManifest, type SkillSyncManifestEntry, type SkillThreeWayMergeConflict, type SkillSyncWorkspaceSnapshot } from "../../../core/contracts/skills-sync.contracts.js";
export declare class BroccoliSkillsSyncSubstrate {
    private readonly objects;
    private readonly refs;
    private manifest;
    private readonly activeConflicts;
    private totalPushes;
    private totalPulls;
    private totalMerges;
    constructor(owner?: string);
    putObject(obj: SkillSyncObject): void;
    getObject(hash: string): SkillSyncObject | undefined;
    hasObject(hash: string): boolean;
    listObjects(): readonly SkillSyncObject[];
    getRef(refPath: string): string | undefined;
    setRef(refPath: string, commitHash: string): void;
    /**
     * Atomic Compare-And-Swap on ref head.
     */
    compareAndSwapRef(refPath: string, expectedOldHash: string | undefined, newHash: string): boolean;
    getManifest(): SkillSyncManifest;
    setManifest(manifest: SkillSyncManifest): void;
    updateSkillManifestEntry(entry: SkillSyncManifestEntry): void;
    getSkillManifestEntry(skillName: string): SkillSyncManifestEntry | undefined;
    setConflicts(conflicts: readonly SkillThreeWayMergeConflict[]): void;
    getConflicts(): readonly SkillThreeWayMergeConflict[];
    resolveConflict(skillName: string, filePath: string): boolean;
    clearConflicts(): void;
    recordPush(): void;
    recordPull(): void;
    recordMerge(): void;
    getMetrics(): {
        totalObjects: number;
        totalRefs: number;
        manifestSkillsCount: number;
        activeConflictsCount: number;
        totalPushes: number;
        totalPulls: number;
        totalMerges: number;
    };
    createSnapshot(snapshotId: string): SkillSyncWorkspaceSnapshot;
    restoreSnapshot(snapshot: SkillSyncWorkspaceSnapshot): void;
    clear(): void;
}
