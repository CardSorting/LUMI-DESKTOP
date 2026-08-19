/**
 * batch-evaluation-supervisor.ts
 *
 * Master Batch Evaluation Supervisor orchestrating SWE benchmark runs,
 * parallel task pipelines, automated grading loops, and SLA health audits (Phase 84 / ADR-036).
 */
import { DeterministicBatchEvaluator } from "../../../tooling/extensions/batch/deterministic-batch-evaluator.js";
import { BroccoliBatchSubstrate } from "../../../sessions/extensions/batch/broccoli-batch-substrate.js";
export class BatchEvaluationSupervisor {
    evaluator;
    substrate;
    currentFrame;
    constructor(evaluator, substrate) {
        this.evaluator = evaluator;
        this.substrate = substrate;
        this.currentFrame = 1;
    }
    setFrameIndex(frame) {
        this.currentFrame = frame;
    }
    /**
     * Creates a new benchmark evaluation run.
     */
    createRun(title, benchmarkType = "swe_bench", config = {}) {
        const run = this.evaluator.createRun(title, benchmarkType, config);
        this.substrate.recordRun(run);
        return run;
    }
    /**
     * Enqueues a batch task for execution.
     */
    enqueueTask(runId, prompt, expectedCriteria = [], options = {}) {
        const task = this.evaluator.enqueueTask(runId, prompt, expectedCriteria, options);
        this.substrate.recordTask(task);
        return task;
    }
    /**
     * Executes a single batch task and records the graded result.
     */
    async executeTask(taskId, taskRunner) {
        const result = await this.evaluator.executeTask(taskId, taskRunner);
        this.substrate.recordResult(result);
        return result;
    }
    /**
     * Executes all pending tasks in a run with bounded concurrency.
     */
    async executeRun(runId, taskRunner) {
        const tasks = this.evaluator.listTasks(runId);
        for (const task of tasks) {
            if (!this.evaluator.getResult(task.id)) {
                await this.executeTask(task.id, taskRunner);
            }
        }
        const metrics = this.evaluator.recomputeRunMetrics(runId);
        const updatedRun = this.evaluator.getRun(runId);
        if (updatedRun) {
            this.substrate.recordRun(updatedRun);
        }
        return metrics;
    }
    // ---------------------------------------------------------------------------
    // Queries & Diagnostics
    // ---------------------------------------------------------------------------
    getRun(runId) {
        return this.substrate.getRun(runId) ?? this.evaluator.getRun(runId);
    }
    listRuns(limit = 20) {
        return this.substrate.listRuns(limit);
    }
    getTask(taskId) {
        return this.substrate.getTask(taskId) ?? this.evaluator.getTask(taskId);
    }
    listTasks(runId, limit = 50) {
        return this.substrate.listTasks(runId, limit);
    }
    getResult(taskId) {
        return this.substrate.getResult(taskId) ?? this.evaluator.getResult(taskId);
    }
    listResults(runId, limit = 50) {
        return this.substrate.listResults(runId, limit);
    }
    updateTaskStatus(taskId, status) {
        return this.substrate.updateTaskStatus(taskId, status);
    }
    auditHealth() {
        return this.substrate.auditBatchHealth();
    }
    getMetrics() {
        return this.substrate.getBatchMetrics();
    }
    getGroupedTasks(groupBy, sortBy, direction) {
        return this.substrate.getGroupedTasks(groupBy, sortBy, direction);
    }
    queryDsl(query) {
        return this.substrate.queryTasksDsl(query);
    }
    bulkCancel(taskIds) {
        return this.substrate.bulkCancelTasks(taskIds);
    }
    bulkRetry(taskIds) {
        return this.substrate.bulkRetryTasks(taskIds);
    }
    getStats() {
        return this.substrate.exportSnapshot();
    }
    undo() {
        return this.substrate.undo();
    }
    redo() {
        return this.substrate.redo();
    }
    exportHtml() {
        return this.substrate.exportInteractiveHtmlView();
    }
    exportMarkdown() {
        return this.substrate.exportMarkdownReport();
    }
    exportCsv() {
        return this.substrate.exportCsvReport();
    }
    getEvaluator() {
        return this.evaluator;
    }
    getSubstrate() {
        return this.substrate;
    }
}
