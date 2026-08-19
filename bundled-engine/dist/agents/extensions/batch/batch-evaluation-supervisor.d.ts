/**
 * batch-evaluation-supervisor.ts
 *
 * Master Batch Evaluation Supervisor orchestrating SWE benchmark runs,
 * parallel task pipelines, automated grading loops, and SLA health audits (Phase 84 / ADR-036).
 */
import type { BatchBenchmarkType, BatchBulkMutationResult, BatchDslQueryFilter, BatchExecutionConfig, BatchGroupBy, BatchGroupedLane, BatchHealthAuditReport, BatchMetricsReport, BatchPriority, BatchRunMetrics, BatchRunState, BatchSortBy, BatchSortDirection, BatchTaskItem, BatchTaskResult, BatchTaskStatus, BatchWorkspaceSnapshot } from "../../../core/contracts/batch.contracts.js";
import { DeterministicBatchEvaluator } from "../../../tooling/extensions/batch/deterministic-batch-evaluator.js";
import { BroccoliBatchSubstrate } from "../../../sessions/extensions/batch/broccoli-batch-substrate.js";
export declare class BatchEvaluationSupervisor {
    private readonly evaluator;
    private readonly substrate;
    private currentFrame;
    constructor(evaluator: DeterministicBatchEvaluator, substrate: BroccoliBatchSubstrate);
    setFrameIndex(frame: number): void;
    /**
     * Creates a new benchmark evaluation run.
     */
    createRun(title: string, benchmarkType?: BatchBenchmarkType, config?: Partial<BatchExecutionConfig>): BatchRunState;
    /**
     * Enqueues a batch task for execution.
     */
    enqueueTask(runId: string, prompt: string, expectedCriteria?: readonly string[], options?: {
        priority?: BatchPriority;
        benchmarkType?: BatchBenchmarkType;
        timeoutMs?: number;
        maxRetries?: number;
        tags?: readonly string[];
        metadata?: Record<string, unknown>;
    }): BatchTaskItem;
    /**
     * Executes a single batch task and records the graded result.
     */
    executeTask(taskId: string, taskRunner?: (prompt: string) => Promise<string>): Promise<BatchTaskResult>;
    /**
     * Executes all pending tasks in a run with bounded concurrency.
     */
    executeRun(runId: string, taskRunner?: (prompt: string) => Promise<string>): Promise<BatchRunMetrics | undefined>;
    getRun(runId: string): BatchRunState | undefined;
    listRuns(limit?: number): readonly BatchRunState[];
    getTask(taskId: string): BatchTaskItem | undefined;
    listTasks(runId?: string, limit?: number): readonly BatchTaskItem[];
    getResult(taskId: string): BatchTaskResult | undefined;
    listResults(runId?: string, limit?: number): readonly BatchTaskResult[];
    updateTaskStatus(taskId: string, status: BatchTaskStatus): boolean;
    auditHealth(): BatchHealthAuditReport;
    getMetrics(): BatchMetricsReport;
    getGroupedTasks(groupBy?: BatchGroupBy, sortBy?: BatchSortBy, direction?: BatchSortDirection): readonly BatchGroupedLane[];
    queryDsl(query: BatchDslQueryFilter | string): readonly BatchTaskItem[];
    bulkCancel(taskIds: readonly string[]): BatchBulkMutationResult;
    bulkRetry(taskIds: readonly string[]): BatchBulkMutationResult;
    getStats(): BatchWorkspaceSnapshot;
    undo(): boolean;
    redo(): boolean;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
    getEvaluator(): DeterministicBatchEvaluator;
    getSubstrate(): BroccoliBatchSubstrate;
}
