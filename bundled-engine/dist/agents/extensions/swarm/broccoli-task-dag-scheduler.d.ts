/**
 * [LAYER: AGENTS EXTENSION]
 * Pass 119: Broccoli Task DAG Scheduler
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/orchestration).
 * Dependency-based task scheduling (dependsOnTaskIds), topological sort execution queues,
 * and failure cascade resolution. Zero external dependencies.
 */
export type TaskStatus = "pending" | "running" | "completed" | "failed" | "skipped";
export interface DagTaskNode {
    id: string;
    taskPrompt: string;
    dependsOnTaskIds: string[];
    status: TaskStatus;
    result?: unknown;
    error?: string;
    createdAt: number;
}
export declare class BroccoliTaskDagScheduler {
    private readonly tasks;
    /**
     * Adds a task node to the DAG with dependency requirements.
     */
    addTask(id: string, taskPrompt: string, dependsOnTaskIds?: string[]): DagTaskNode;
    /**
     * Evaluates topological execution order, returning ready tasks with satisfied dependencies.
     */
    getReadyTasks(): DagTaskNode[];
    /**
     * Marks a task as completed and returns next ready tasks.
     */
    markCompleted(id: string, result?: unknown): DagTaskNode[];
    /**
     * Marks a task as failed and cascade-skips downstream dependent tasks.
     */
    markFailed(id: string, error: string): void;
    /**
     * Checks if all DAG tasks have finished execution (completed, failed, or skipped).
     */
    isFinished(): boolean;
    /**
     * Returns current DAG metrics.
     */
    getMetrics(): {
        total: number;
        completed: number;
        failed: number;
        skipped: number;
    };
}
