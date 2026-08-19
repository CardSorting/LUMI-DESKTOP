/**
 * deterministic-kanban-engine.ts
 *
 * Deterministic rules engine for Kanban column state transitions, DAG cycle detection,
 * Natural Query DSL parsing, Unblock Loop Breaking, and Auto-Progression (ADR-118).
 */
import type { KanbanColumn, KanbanQueryFilter, KanbanStageCategory, KanbanTask } from "../../../core/contracts/kanban.contracts.js";
export declare class DeterministicKanbanEngine {
    /**
     * Defines allowable state transitions across the 9-state lifecycle.
     */
    private static readonly ALLOWED_TRANSITIONS;
    /**
     * Validates if a column transition is allowed by the state machine.
     */
    isValidTransition(from: KanbanColumn, to: KanbanColumn): boolean;
    /**
     * Topologically sorts tasks by their dependency DAG order.
     */
    topologicalSort(tasks: readonly KanbanTask[]): readonly KanbanTask[];
    /**
     * Detects if adding or mutating dependencies creates a circular dependency DAG.
     */
    hasDependencyCycle(taskId: string, proposedBlockedBy: readonly string[], allTasks: readonly KanbanTask[]): boolean;
    /**
     * Checks if all dependencies for a given task have transitioned to 'done'.
     */
    isTaskUnblocked(task: KanbanTask, allTasks: readonly KanbanTask[]): boolean;
    /**
     * Returns the unresolved blockers for a task.
     */
    getEffectiveBlockers(task: KanbanTask, allTasks: readonly KanbanTask[]): readonly KanbanTask[];
    /**
     * Automatically promotes unblocked 'todo' or dependency-blocked tasks to 'ready'.
     */
    recomputeReady(tasks: readonly KanbanTask[]): {
        promotedTaskIds: string[];
        updatedTasks: KanbanTask[];
    };
    /**
     * Natural Query DSL Parser (Linear/GitHub Projects-style syntax).
     * E.g. `is:open is:blocked priority:urgent assignee:agent-1 tag:bug auth migration`
     */
    parseQuery(dsl: string): KanbanQueryFilter;
    /**
     * Evaluates if a task satisfies the structured and/or natural query filter.
     */
    matchesFilter(task: KanbanTask, filter: KanbanQueryFilter, allTasks?: readonly KanbanTask[]): boolean;
    /**
     * Helper to map a column status to a macro stage category.
     */
    mapColumnToCategory(column: KanbanColumn): KanbanStageCategory;
}
