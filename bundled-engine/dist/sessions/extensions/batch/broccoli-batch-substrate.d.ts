/**
 * broccoli-batch-substrate.ts
 *
 * In-memory zero-GC Broccolidb substrate leveraging the Hybrid BroccoliDB Kernel
 * for Batch Evaluation runs, task ledgers, automated grading scores, and SLA health audits (Phase 84 / ADR-036).
 */
import type { BatchBulkMutationResult, BatchDslQueryFilter, BatchGroupBy, BatchGroupedLane, BatchHealthAuditReport, BatchMetricsReport, BatchRunState, BatchSortBy, BatchSortDirection, BatchTaskItem, BatchTaskResult, BatchTaskStatus, BatchWorkspaceSnapshot, IBroccoliBatchSubstrate } from "../../../core/contracts/batch.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliBatchSubstrate implements IBroccoliBatchSubstrate {
    private readonly runs;
    private readonly tasks;
    private readonly results;
    private readonly auditLogs;
    private activeRunId?;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private runsTable?;
    private tasksTable?;
    private resultsTable?;
    private auditsTable?;
    constructor(dbKernel?: IBroccoliDatabaseKernel);
    private pushUndoRecord;
    undo(): boolean;
    redo(): boolean;
    recordRun(run: BatchRunState): void;
    getRun(runId: string): BatchRunState | undefined;
    listRuns(limit?: number): readonly BatchRunState[];
    recordTask(task: BatchTaskItem): void;
    getTask(taskId: string): BatchTaskItem | undefined;
    listTasks(runId?: string, limit?: number): readonly BatchTaskItem[];
    recordResult(result: BatchTaskResult): void;
    getResult(taskId: string): BatchTaskResult | undefined;
    listResults(runId?: string, limit?: number): readonly BatchTaskResult[];
    updateTaskStatus(taskId: string, status: BatchTaskStatus): boolean;
    auditBatchHealth(): BatchHealthAuditReport;
    getBatchMetrics(): BatchMetricsReport;
    getGroupedTasks(groupBy?: BatchGroupBy, sortBy?: BatchSortBy, direction?: BatchSortDirection): readonly BatchGroupedLane[];
    queryTasksDsl(query: BatchDslQueryFilter | string): readonly BatchTaskItem[];
    private parseDslQuery;
    bulkCancelTasks(taskIds: readonly string[]): BatchBulkMutationResult;
    bulkRetryTasks(taskIds: readonly string[]): BatchBulkMutationResult;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(): BatchWorkspaceSnapshot;
    importSnapshot(snapshot: BatchWorkspaceSnapshot): void;
    recordAudit(runId: string, action: string, operator: string, details: string, taskId?: string): void;
    clear(): void;
}
