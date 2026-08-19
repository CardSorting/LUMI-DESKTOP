/**
 * broccoli-checkpoint-substrate.ts
 *
 * In-memory zero-GC Broccolidb substrate leveraging the Hybrid BroccoliDB Kernel
 * for CAS metadata, Merkle commit history, branch references, and checkpoint ledgers (Phase 87 / ADR-039).
 */
import type { CheckpointAuditRow, CheckpointBranchRef, CheckpointBulkMutationResult, CheckpointDslQueryFilter, CheckpointGroupBy, CheckpointGroupedLane, CheckpointHealthAuditReport, CheckpointMetricsReport, CheckpointNode, CheckpointOpLogEntry, CheckpointOpLogType, CheckpointSortBy, CheckpointSortDirection, CheckpointStagingFile, CheckpointTagRef, CheckpointWorkspaceSnapshot, IBroccoliCheckpointSubstrate } from "../../../core/contracts/checkpoint.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliCheckpointSubstrate implements IBroccoliCheckpointSubstrate {
    private checkpoints;
    private readonly branches;
    private readonly tags;
    private readonly stagingArea;
    private readonly opLog;
    private readonly auditLogs;
    private activeBranch;
    private currentHeadId?;
    private totalBlobs;
    private totalBytes;
    private totalChunks;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private nodesTable?;
    private blobsTable?;
    private treesTable?;
    private refsTable?;
    private chunksTable?;
    private opLogTable?;
    private auditsTable?;
    constructor(dbKernel?: IBroccoliDatabaseKernel);
    private initBroccoliDbTables;
    recordCheckpoint(node: CheckpointNode, totalBlobs: number, totalBytes: number, totalChunks?: number): void;
    setHead(commitId?: string): void;
    getHead(): string | undefined;
    setActiveBranch(branchName: string): void;
    getActiveBranch(): string;
    createBranch(name: string, commitId: string): CheckpointBranchRef;
    getBranch(name: string): CheckpointBranchRef | undefined;
    listBranches(): readonly CheckpointBranchRef[];
    createTag(name: string, commitId: string, message?: string): CheckpointTagRef;
    listTags(): readonly CheckpointTagRef[];
    listCheckpoints(limit?: number): readonly CheckpointNode[];
    getCheckpoint(id: string): CheckpointNode | undefined;
    stageFile(path: string, content: Uint8Array | string, mode?: number): void;
    unstageFile(path: string): boolean;
    getStagedFiles(): readonly CheckpointStagingFile[];
    clearStaging(): void;
    recordOpLog(opType: CheckpointOpLogType, description: string, headBefore?: string, headAfter?: string, affectedCommitIds?: readonly string[]): CheckpointOpLogEntry;
    getOpLog(limit?: number): readonly CheckpointOpLogEntry[];
    recordAudit(action: string, operator: string, targetId: string, reason: string): void;
    getAuditLogs(limit?: number): readonly CheckpointAuditRow[];
    getDbKernel(): IBroccoliDatabaseKernel | undefined;
    auditCheckpointHealth(): CheckpointHealthAuditReport;
    getCheckpointMetrics(): CheckpointMetricsReport;
    getGroupedCheckpoints(groupBy?: CheckpointGroupBy, sortBy?: CheckpointSortBy, direction?: CheckpointSortDirection): readonly CheckpointGroupedLane[];
    parseDslQuery(rawQuery: string): CheckpointDslQueryFilter;
    queryCheckpointsDsl(query: CheckpointDslQueryFilter | string): readonly CheckpointNode[];
    bulkDeleteCheckpoints(checkpointIds: readonly string[]): CheckpointBulkMutationResult;
    private recordUndo;
    undo(): boolean;
    redo(): boolean;
    exportSnapshot(): CheckpointWorkspaceSnapshot;
    importSnapshot(snapshot: CheckpointWorkspaceSnapshot): void;
    clear(): void;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportInteractiveHtmlView(): string;
}
