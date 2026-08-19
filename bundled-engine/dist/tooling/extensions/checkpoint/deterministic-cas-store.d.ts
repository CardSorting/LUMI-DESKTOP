/**
 * deterministic-cas-store.ts
 *
 * In-memory zero-GC Content-Addressable Storage (CAS) with 256-Shard Partitioning,
 * Jujutsu-style Stable Change-IDs, Operation Log (OpLog) Meta-DAG, Ed25519 Signatures,
 * Asynchronous Conflict Materialization, Bloom Filter Probing, CDC Chunking,
 * Binary Delta Compression, Bisect Engine, Line Blame, and Git Bundles (Phase 87 / ADR-039).
 */
import type { CasBlob, CasDeltaCompressionStats, CasDeltaPatch, CasPackfileManifest, CheckpointBisectResult, CheckpointBisectState, CheckpointBlameReport, CheckpointBranchRef, CheckpointCherryPickResult, CheckpointDiffResult, CheckpointMergeResult, CheckpointNode, CheckpointOpLogEntry, CheckpointRebaseResult, CheckpointRevertResult, CheckpointSignatureManifest, CheckpointSquashResult, CheckpointStagingFile, CheckpointTagRef, CheckpointWorkingTreeStatus, GitBundlePayload, TreeEntry } from "../../../core/contracts/checkpoint.contracts.js";
export declare class DeterministicCasStore {
    private readonly shards;
    private readonly chunks;
    private readonly deltas;
    private readonly trees;
    private readonly bloomFilters;
    private readonly commits;
    private readonly changeIdToCommitMap;
    private readonly branches;
    private readonly tags;
    private readonly stagingArea;
    private readonly packfiles;
    private readonly opLog;
    private readonly opUndoStack;
    private readonly opRedoStack;
    private activeBranch;
    private headId?;
    private activeBisectState?;
    static readonly CHUNK_THRESHOLD: number;
    static readonly CHUNK_SIZE: number;
    static readonly BLOOM_SIZE_BITS = 1024;
    constructor();
    /**
     * Computes SHA-256 hash of a string or buffer.
     */
    hashData(data: Uint8Array | string): string;
    /**
     * Generates a stable Jujutsu-style Change-ID (e.g. kzzqovup...).
     */
    generateChangeId(hint?: string): string;
    /**
     * Stores a binary blob in the CAS store with automatic 256-shard partitioning and CDC.
     */
    putBlob(data: Uint8Array | string, mimeType?: string): CasBlob;
    getBlob(hash: string): CasBlob | undefined;
    rehydrateBlob(hash: string): Uint8Array | undefined;
    createDelta(sourceData: Uint8Array, targetData: Uint8Array): CasDeltaPatch;
    applyDelta(sourceData: Uint8Array, deltaData: Uint8Array): Uint8Array;
    getDeltaCompressionStats(): CasDeltaCompressionStats;
    private buildBloomFilter;
    probeBloomFilter(treeHash: string, path: string): boolean;
    private recordOp;
    getOpLog(limit?: number): readonly CheckpointOpLogEntry[];
    signCommit(commitId: string, privateKeyHex?: string, publicKeyHex?: string): CheckpointSignatureManifest;
    verifyCommitSignature(commitId: string): boolean;
    stageFile(path: string, content: Uint8Array | string, mode?: number): void;
    unstageFile(path: string): boolean;
    getStagedFiles(): readonly CheckpointStagingFile[];
    clearStaging(): void;
    getWorkingTreeStatus(currentFiles: readonly {
        path: string;
        data: Uint8Array | string;
    }[]): CheckpointWorkingTreeStatus;
    putTree(files: readonly {
        path: string;
        data: Uint8Array | string;
        mode?: number;
    }[]): {
        treeHash: string;
        entries: readonly TreeEntry[];
        totalBytes: number;
        chunkCount: number;
    };
    getTree(treeHash: string): readonly TreeEntry[] | undefined;
    createCommit(message: string, files: readonly {
        path: string;
        data: Uint8Array | string;
        mode?: number;
    }[], frameIndex?: number, parentId?: string, branchName?: string, existingChangeId?: string): CheckpointNode;
    commitStaged(message: string, frameIndex?: number): CheckpointNode | undefined;
    getCommit(commitId: string): CheckpointNode | undefined;
    getCommitByChangeId(changeId: string): CheckpointNode | undefined;
    getHead(): CheckpointNode | undefined;
    setHead(commitId: string): boolean;
    createBranch(name: string, commitId?: string): CheckpointBranchRef;
    switchBranch(name: string): boolean;
    getActiveBranch(): string;
    getBranch(name: string): CheckpointBranchRef | undefined;
    listBranches(): readonly CheckpointBranchRef[];
    createTag(name: string, commitId: string, message?: string): CheckpointTagRef;
    listTags(): readonly CheckpointTagRef[];
    cherryPick(commitId: string, targetBranchName: string): CheckpointCherryPickResult;
    revert(commitId: string): CheckpointRevertResult;
    startBisect(goodCommitId: string, badCommitId: string): CheckpointBisectResult;
    stepBisect(verdict: "good" | "bad"): CheckpointBisectResult;
    getBisectState(): CheckpointBisectState | undefined;
    blame(path: string, commitId?: string): CheckpointBlameReport;
    createPackfile(blobHashes: readonly string[]): CasPackfileManifest;
    getPackfile(packfileId: string): CasPackfileManifest | undefined;
    rebase(sourceBranchName: string, ontoBranchName: string): CheckpointRebaseResult;
    squash(commitIds: readonly string[], message: string): CheckpointSquashResult;
    exportGitBundle(): GitBundlePayload;
    importGitBundle(payload: GitBundlePayload): {
        importedCommits: number;
        importedBlobs: number;
    };
    diffCommits(commitAId: string, commitBId: string): CheckpointDiffResult;
    findLowestCommonAncestor(commitAId: string, commitBId: string): string | undefined;
    mergeCheckpoints(oursId: string, theirsId: string, baseId?: string): CheckpointMergeResult;
    pruneOrphanBlobs(): {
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
    getStats(): {
        totalBlobs: number;
        totalBytes: number;
        totalChunks: number;
        totalDeltas: number;
        totalTrees: number;
        totalShards: number;
        activeShards: number;
        checkpointCount: number;
        stagedCount: number;
        packfileCount: number;
        opLogCount: number;
        activeBranch: string;
        currentHeadId?: string;
    };
    clear(): void;
}
