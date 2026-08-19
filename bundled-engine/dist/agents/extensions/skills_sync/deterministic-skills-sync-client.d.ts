/**
 * deterministic-skills-sync-client.ts
 *
 * Content-addressed SHA-256 object creation (blobs, trees, commits),
 * 3-way tree merge engine, and provenance classifier (Phase 112 / ADR-088 / Target #45).
 */
import type { SkillSyncObject, SkillSyncTree, SkillSyncTreeEntry, SkillSyncCommit, SkillThreeWayMergeResult, SkillProvenanceState } from "../../../core/contracts/skills-sync.contracts.js";
export declare class DeterministicSkillsSyncClient {
    /**
     * Compute deterministic SHA-256 hash.
     */
    computeHash(content: string): string;
    /**
     * Create content-addressed blob object.
     */
    createBlob(content: string): SkillSyncObject;
    /**
     * Create content-addressed tree object with canonical lexicographical sorting.
     */
    createTree(entries: readonly SkillSyncTreeEntry[]): {
        tree: SkillSyncTree;
        obj: SkillSyncObject;
    };
    /**
     * Create content-addressed commit object.
     */
    createCommit(params: {
        treeHash: string;
        parentHash?: string;
        author: string;
        message: string;
        timestamp?: number;
    }): {
        commit: SkillSyncCommit;
        obj: SkillSyncObject;
    };
    /**
     * Perform 3-way tree merge between common ancestor (base), remote, and local workspace tree.
     */
    mergeTrees(baseTree?: SkillSyncTree, remoteTree?: SkillSyncTree, localTree?: SkillSyncTree): SkillThreeWayMergeResult;
    /**
     * Classify skill provenance state.
     */
    classifySkillProvenance(currentContentHash: string, originHash?: string, lastSyncedCommitHash?: string): SkillProvenanceState;
}
