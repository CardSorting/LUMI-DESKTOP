/**
 * deterministic-batch-evaluator.ts
 *
 * Deterministic Batch Evaluator, SWE Benchmark Runner & Dataset Orchestration Engine
 * with concurrency throttling, seed-based PRNG reproducibility, automated criteria grading,
 * and zero-GC lifecycle management (Phase 84 / ADR-036).
 */
import type { BatchBenchmarkType, BatchExecutionConfig, BatchPriority, BatchRunMetrics, BatchRunState, BatchTaskItem, BatchTaskResult, BatchWorkspaceSnapshot } from "../../../core/contracts/batch.contracts.js";
export declare class DeterministicBatchEvaluator {
    private readonly runs;
    private readonly tasks;
    private readonly results;
    private activeRunId?;
    constructor();
    /**
     * Generates a deterministic run ID.
     */
    generateRunId(title: string, seed: number): string;
    /**
     * Generates a deterministic task ID.
     */
    generateTaskId(runId: string, prompt: string, index: number): string;
    /**
     * Creates a new benchmark evaluation run.
     */
    createRun(title: string, benchmarkType?: BatchBenchmarkType, config?: Partial<BatchExecutionConfig>): BatchRunState;
    /**
     * Enqueues a batch task into a benchmark run.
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
     * Executes and grades a single batch task.
     */
    executeTask(taskId: string, taskRunner?: (prompt: string) => Promise<string>): Promise<BatchTaskResult>;
    /**
     * Recomputes real-time run metrics.
     */
    recomputeRunMetrics(runId: string): BatchRunMetrics | undefined;
    getRun(runId: string): BatchRunState | undefined;
    listRuns(limit?: number): readonly BatchRunState[];
    getTask(taskId: string): BatchTaskItem | undefined;
    listTasks(runId?: string, limit?: number): readonly BatchTaskItem[];
    getResult(taskId: string): BatchTaskResult | undefined;
    listResults(runId?: string, limit?: number): readonly BatchTaskResult[];
    getActiveRun(): BatchRunState | undefined;
    exportSnapshot(): BatchWorkspaceSnapshot;
    importSnapshot(snapshot: BatchWorkspaceSnapshot): void;
    clear(): void;
}
