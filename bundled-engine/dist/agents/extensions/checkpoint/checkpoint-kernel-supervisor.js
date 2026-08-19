/**
 * checkpoint-kernel-supervisor.ts
 *
 * Master Checkpoint Kernel Supervisor managing transparent pre-mutation captures,
 * 256-shard CAS storage, Jujutsu-style Change-IDs, OpLog repo time-travel, Ed25519 signatures,
 * Bloom filter path probes, cherry-picking, reverts, bisecting, and zero-disk state rollbacks (Phase 87 / ADR-039).
 */
import { performance } from "node:perf_hooks";
import { DeterministicCasStore } from "../../../tooling/extensions/checkpoint/deterministic-cas-store.js";
import { BroccoliCheckpointSubstrate } from "../../../sessions/extensions/checkpoint/broccoli-checkpoint-substrate.js";
export class CheckpointKernelSupervisor {
    store;
    substrate;
    constructor(store, substrate) {
        this.store = store;
        this.substrate = substrate;
    }
    /**
     * Creates a Merkle filesystem checkpoint commit.
     */
    checkpoint(message, files, frameIndex = 1, parentId, branchName, existingChangeId) {
        const commit = this.store.createCommit(message, files, frameIndex, parentId, branchName, existingChangeId);
        const stats = this.store.getStats();
        this.substrate.recordCheckpoint(commit, stats.totalBlobs, stats.totalBytes, stats.totalChunks);
        return commit;
    }
    /**
     * Restores files from a specific checkpoint commit.
     */
    rollback(checkpointId) {
        const startedAt = performance.now();
        const commit = this.store.getCommit(checkpointId);
        if (!commit) {
            return {
                success: false,
                restoredFiles: [],
                durationMs: Number((performance.now() - startedAt).toFixed(3)),
                error: `Checkpoint commit '${checkpointId}' not found`,
            };
        }
        const tree = this.store.getTree(commit.treeHash);
        if (!tree) {
            return {
                success: false,
                restoredFiles: [],
                durationMs: Number((performance.now() - startedAt).toFixed(3)),
                error: `Merkle tree '${commit.treeHash}' not found in CAS store`,
            };
        }
        const restoredFiles = [];
        for (let i = 0; i < tree.length; i++) {
            const entry = tree[i];
            const blob = this.store.getBlob(entry.hash);
            if (blob) {
                const data = blob.isChunked ? this.store.rehydrateBlob(entry.hash) ?? blob.data : blob.data;
                restoredFiles.push({
                    path: entry.path,
                    data,
                    mode: entry.mode,
                    size: blob.size,
                });
            }
        }
        this.store.setHead(checkpointId);
        this.substrate.setHead(checkpointId);
        const duration = Number((performance.now() - startedAt).toFixed(3));
        return {
            success: true,
            restoredFiles,
            durationMs: duration,
        };
    }
    /**
     * Dry-run preview of files that would be restored on rollback.
     */
    rollbackDryRun(checkpointId) {
        const commit = this.store.getCommit(checkpointId);
        if (!commit)
            return { success: false, fileCount: 0, totalBytes: 0, files: [], error: `Commit '${checkpointId}' not found` };
        const tree = this.store.getTree(commit.treeHash);
        if (!tree)
            return { success: false, fileCount: 0, totalBytes: 0, files: [], error: `Tree '${commit.treeHash}' not found` };
        return {
            success: true,
            fileCount: tree.length,
            totalBytes: commit.stats.byteCount,
            files: tree.map((e) => e.path),
        };
    }
    /**
     * Cryptographic commit signing & verification.
     */
    signCommit(commitId, privateKeyHex, publicKeyHex) {
        return this.store.signCommit(commitId, privateKeyHex, publicKeyHex);
    }
    verifyCommitSignature(commitId) {
        return this.store.verifyCommitSignature(commitId);
    }
    /**
     * Jujutsu-style Change-ID lookup.
     */
    getCommitByChangeId(changeId) {
        return this.store.getCommitByChangeId(changeId);
    }
    /**
     * Operation Log (OpLog) access.
     */
    getOpLog(limit = 50) {
        return this.store.getOpLog(limit);
    }
    /**
     * Bloom filter fast path probe.
     */
    probeBloomFilter(treeHash, path) {
        return this.store.probeBloomFilter(treeHash, path);
    }
    /**
     * Cherry-pick a commit onto a target branch.
     */
    cherryPick(commitId, targetBranch) {
        const res = this.store.cherryPick(commitId, targetBranch);
        if (res.success && res.newCommitId) {
            const c = this.store.getCommit(res.newCommitId);
            if (c) {
                const stats = this.store.getStats();
                this.substrate.recordCheckpoint(c, stats.totalBlobs, stats.totalBytes, stats.totalChunks);
            }
        }
        return res;
    }
    /**
     * Revert a commit by creating an inverse delta anti-commit.
     */
    revert(commitId) {
        const res = this.store.revert(commitId);
        if (res.success && res.revertCommitId) {
            const c = this.store.getCommit(res.revertCommitId);
            if (c) {
                const stats = this.store.getStats();
                this.substrate.recordCheckpoint(c, stats.totalBlobs, stats.totalBytes, stats.totalChunks);
            }
        }
        return res;
    }
    /**
     * Bisect regression locator.
     */
    startBisect(goodCommitId, badCommitId) {
        return this.store.startBisect(goodCommitId, badCommitId);
    }
    stepBisect(verdict) {
        return this.store.stepBisect(verdict);
    }
    getBisectState() {
        return this.store.getBisectState();
    }
    /**
     * Line-level evolution blame attribution.
     */
    blame(path, commitId) {
        return this.store.blame(path, commitId);
    }
    /**
     * Packfile operations.
     */
    createPackfile(blobHashes) {
        return this.store.createPackfile(blobHashes);
    }
    getPackfile(packfileId) {
        return this.store.getPackfile(packfileId);
    }
    /**
     * Virtual Staging Area Operations.
     */
    stageFile(path, content, mode) {
        this.store.stageFile(path, content, mode);
        this.substrate.stageFile(path, content, mode);
    }
    unstageFile(path) {
        const ok = this.store.unstageFile(path);
        if (ok)
            this.substrate.unstageFile(path);
        return ok;
    }
    getStagedFiles() {
        return this.store.getStagedFiles();
    }
    clearStaging() {
        this.store.clearStaging();
        this.substrate.clearStaging();
    }
    commitStaged(message, frameIndex = 1) {
        const commit = this.store.commitStaged(message, frameIndex);
        if (commit) {
            const stats = this.store.getStats();
            this.substrate.recordCheckpoint(commit, stats.totalBlobs, stats.totalBytes, stats.totalChunks);
            this.substrate.clearStaging();
        }
        return commit;
    }
    getWorkingTreeStatus(currentFiles) {
        return this.store.getWorkingTreeStatus(currentFiles);
    }
    /**
     * Computes file-level diff between two commits.
     */
    diff(commitA, commitB) {
        return this.store.diffCommits(commitA, commitB);
    }
    /**
     * Merges two branches or commits with 3-way conflict detection.
     */
    merge(oursId, theirsId, baseId) {
        const res = this.store.mergeCheckpoints(oursId, theirsId, baseId);
        if (res.success && res.mergedCommitId) {
            const mergedCommit = this.store.getCommit(res.mergedCommitId);
            if (mergedCommit) {
                const stats = this.store.getStats();
                this.substrate.recordCheckpoint(mergedCommit, stats.totalBlobs, stats.totalBytes, stats.totalChunks);
            }
        }
        return res;
    }
    /**
     * Rebase branch onto target branch.
     */
    rebase(sourceBranchName, ontoBranchName) {
        return this.store.rebase(sourceBranchName, ontoBranchName);
    }
    /**
     * Squash multiple commits into one.
     */
    squash(commitIds, message) {
        return this.store.squash(commitIds, message);
    }
    /**
     * Git Bundle Interoperability.
     */
    exportGitBundle() {
        return this.store.exportGitBundle();
    }
    importGitBundle(payload) {
        return this.store.importGitBundle(payload);
    }
    getDeltaCompressionStats() {
        return this.store.getDeltaCompressionStats();
    }
    // ---------------------------------------------------------------------------
    // Branch & Tag Operations
    // ---------------------------------------------------------------------------
    createBranch(name, commitId) {
        const ref = this.store.createBranch(name, commitId);
        this.substrate.createBranch(name, ref.commitId);
        return ref;
    }
    switchBranch(name) {
        const ok = this.store.switchBranch(name);
        if (ok) {
            this.substrate.setActiveBranch(name);
        }
        return ok;
    }
    listBranches() {
        return this.store.listBranches();
    }
    createTag(name, commitId, message) {
        const tag = this.store.createTag(name, commitId, message);
        this.substrate.createTag(name, commitId, message);
        return tag;
    }
    listTags() {
        return this.store.listTags();
    }
    // ---------------------------------------------------------------------------
    // Maintenance & Forensics
    // ---------------------------------------------------------------------------
    pruneOrphans() {
        return this.store.pruneOrphanBlobs();
    }
    verifyIntegrity() {
        return this.store.verifyIntegrity();
    }
    getCheckpoint(checkpointId) {
        return this.store.getCommit(checkpointId);
    }
    getTree(treeHash) {
        return this.store.getTree(treeHash);
    }
    getBlob(hash) {
        return this.store.getBlob(hash);
    }
    getStats() {
        return this.substrate.exportSnapshot();
    }
    listCheckpoints(limit = 20) {
        return this.substrate.listCheckpoints(limit);
    }
    getStore() {
        return this.store;
    }
    getSubstrate() {
        return this.substrate;
    }
}
