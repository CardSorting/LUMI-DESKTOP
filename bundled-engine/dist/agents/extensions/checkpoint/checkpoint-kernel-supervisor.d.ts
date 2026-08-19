/**
 * checkpoint-kernel-supervisor.ts
 *
 * Master Checkpoint Kernel Supervisor managing transparent pre-mutation captures,
 * 256-shard CAS storage, Jujutsu-style Change-IDs, OpLog repo time-travel, Ed25519 signatures,
 * Bloom filter path probes, cherry-picking, reverts, bisecting, and zero-disk state rollbacks (Phase 87 / ADR-039).
 */
import type { CasBlob, CasDeltaCompressionStats, CasPackfileManifest, CheckpointBisectResult, CheckpointBisectState, CheckpointBlameReport, CheckpointBranchRef, CheckpointCherryPickResult, CheckpointDiffResult, CheckpointMergeResult, CheckpointNode, CheckpointOpLogEntry, CheckpointRebaseResult, CheckpointRevertResult, CheckpointSignatureManifest, CheckpointSquashResult, CheckpointStagingFile, CheckpointTagRef, CheckpointWorkingTreeStatus, CheckpointWorkspaceSnapshot, GitBundlePayload, TreeEntry } from "../../../core/contracts/checkpoint.contracts.js";
import { DeterministicCasStore } from "../../../tooling/extensions/checkpoint/deterministic-cas-store.js";
import { BroccoliCheckpointSubstrate } from "../../../sessions/extensions/checkpoint/broccoli-checkpoint-substrate.js";
export declare class CheckpointKernelSupervisor {
    private readonly store;
    private readonly substrate;
    constructor(store: DeterministicCasStore, substrate: BroccoliCheckpointSubstrate);
    /**
     * Creates a Merkle filesystem checkpoint commit.
     */
    checkpoint(message: string, files: readonly {
        path: string;
        data: Uint8Array | string;
        mode?: number;
    }[], frameIndex?: number, parentId?: string, branchName?: string, existingChangeId?: string): CheckpointNode;
    /**
     * Restores files from a specific checkpoint commit.
     */
    rollback(checkpointId: string): {
        success: boolean;
        restoredFiles: readonly {
            path: string;
            data: Uint8Array;
            mode: number;
            size: number;
        }[];
        durationMs: number;
        error?: string;
    };
    /**
     * Dry-run preview of files that would be restored on rollback.
     */
    rollbackDryRun(checkpointId: string): {
        success: boolean;
        fileCount: number;
        totalBytes: number;
        files: readonly string[];
        error?: string;
    };
    /**
     * Cryptographic commit signing & verification.
     */
    signCommit(commitId: string, privateKeyHex?: string, publicKeyHex?: string): CheckpointSignatureManifest;
    verifyCommitSignature(commitId: string): boolean;
    /**
     * Jujutsu-style Change-ID lookup.
     */
    getCommitByChangeId(changeId: string): CheckpointNode | undefined;
    /**
     * Operation Log (OpLog) access.
     */
    getOpLog(limit?: number): readonly CheckpointOpLogEntry[];
    /**
     * Bloom filter fast path probe.
     */
    probeBloomFilter(treeHash: string, path: string): boolean;
    /**
     * Cherry-pick a commit onto a target branch.
     */
    cherryPick(commitId: string, targetBranch: string): CheckpointCherryPickResult;
    /**
     * Revert a commit by creating an inverse delta anti-commit.
     */
    revert(commitId: string): CheckpointRevertResult;
    /**
     * Bisect regression locator.
     */
    startBisect(goodCommitId: string, badCommitId: string): CheckpointBisectResult;
    stepBisect(verdict: "good" | "bad"): CheckpointBisectResult;
    getBisectState(): CheckpointBisectState | undefined;
    /**
     * Line-level evolution blame attribution.
     */
    blame(path: string, commitId?: string): CheckpointBlameReport;
    /**
     * Packfile operations.
     */
    createPackfile(blobHashes: readonly string[]): CasPackfileManifest;
    getPackfile(packfileId: string): CasPackfileManifest | undefined;
    /**
     * Virtual Staging Area Operations.
     */
    stageFile(path: string, content: Uint8Array | string, mode?: number): void;
    unstageFile(path: string): boolean;
    getStagedFiles(): readonly CheckpointStagingFile[];
    clearStaging(): void;
    commitStaged(message: string, frameIndex?: number): CheckpointNode | undefined;
    getWorkingTreeStatus(currentFiles: readonly {
        path: string;
        data: Uint8Array | string;
    }[]): CheckpointWorkingTreeStatus;
    /**
     * Computes file-level diff between two commits.
     */
    diff(commitA: string, commitB: string): CheckpointDiffResult;
    /**
     * Merges two branches or commits with 3-way conflict detection.
     */
    merge(oursId: string, theirsId: string, baseId?: string): CheckpointMergeResult;
    /**
     * Rebase branch onto target branch.
     */
    rebase(sourceBranchName: string, ontoBranchName: string): CheckpointRebaseResult;
    /**
     * Squash multiple commits into one.
     */
    squash(commitIds: readonly string[], message: string): CheckpointSquashResult;
    /**
     * Git Bundle Interoperability.
     */
    exportGitBundle(): GitBundlePayload;
    importGitBundle(payload: GitBundlePayload): {
        importedCommits: number;
        importedBlobs: number;
    };
    getDeltaCompressionStats(): CasDeltaCompressionStats;
    createBranch(name: string, commitId?: string): CheckpointBranchRef;
    switchBranch(name: string): boolean;
    listBranches(): readonly CheckpointBranchRef[];
    createTag(name: string, commitId: string, message?: string): CheckpointTagRef;
    listTags(): readonly CheckpointTagRef[];
    pruneOrphans(): {
        reclaimedBlobs: number;
        reclaimedBytes: number;
        remainingBlobs: number;
    };
    verifyIntegrity(): {
        valid: boolean;
        verifiedCommits: number;
        verifiedTrees: number;
        verifiedBlobs: number;
        errors: readonly string[];
    };
    getCheckpoint(checkpointId: string): CheckpointNode | undefined;
    getTree(treeHash: string): readonly TreeEntry[] | undefined;
    getBlob(hash: string): CasBlob | undefined;
    getStats(): CheckpointWorkspaceSnapshot;
    listCheckpoints(limit?: number): readonly CheckpointNode[];
    getStore(): DeterministicCasStore;
    getSubstrate(): BroccoliCheckpointSubstrate;
}
