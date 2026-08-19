/**
 * kanban-board-supervisor.ts
 *
 * Master Kanban Board Supervisor coordinating task lifecycles, DAG dependency resolution,
 * typed blockers, unblock loop breaker, comments, links, desktop notifications, and WIP limits (ADR-118).
 */
import type { KanbanBlockKind, KanbanBoard, KanbanBulkMutationResult, KanbanColumn, KanbanColumnDefinition, KanbanDeadlinesReport, KanbanGroupedSwimlane, KanbanGroupBy, KanbanPriority, KanbanQueryFilter, KanbanReasoningEffort, KanbanRelationType, KanbanSortBy, KanbanSortDirection, KanbanTask, KanbanTaskComment, KanbanTaskEvent, KanbanTaskHierarchy, KanbanTaskLink, KanbanTaskMutation, KanbanVelocityMetrics, KanbanWorkloadBalanceResult, KanbanArchiveResult, KanbanCloneBoardOptions, KanbanIssueTemplateKind, KanbanWorkspaceKind } from "../../../core/contracts/kanban.contracts.js";
import { DeterministicKanbanEngine } from "../../../tooling/extensions/kanban/deterministic-kanban-engine.js";
import { BroccoliKanbanSubstrate } from "../../../sessions/extensions/kanban/broccoli-kanban-substrate.js";
export interface CreateTaskParams {
    boardId?: string;
    title: string;
    description?: string;
    priority?: KanbanPriority;
    column?: KanbanColumn;
    assignee?: string;
    owner?: string;
    tags?: readonly string[];
    blockedBy?: readonly string[];
    blockKind?: KanbanBlockKind;
    blockReason?: string;
    estimatePoints?: number;
    dueDateMs?: number;
    slaDeadlineMs?: number;
    goalMode?: boolean;
    goalMaxTurns?: number;
    workspaceKind?: KanbanWorkspaceKind;
    branchName?: string;
    prUrl?: string;
    commitSha?: string;
    reasoningEffort?: KanbanReasoningEffort;
    metadata?: Record<string, unknown>;
    frameIndex?: number;
}
export interface BoardStatusMetrics {
    boardId: string;
    title: string;
    totalTasks: number;
    columnCounts: Record<KanbanColumn, number>;
    readyTasksCount: number;
    blockedTasksCount: number;
    inProgressCount: number;
    activeAssignees: readonly string[];
    wipViolations: readonly string[];
}
export declare class KanbanBoardSupervisor {
    private engine;
    private substrate;
    private taskCounter;
    constructor(engine: DeterministicKanbanEngine, substrate: BroccoliKanbanSubstrate);
    /**
     * Retrieves underlying substrate.
     */
    getSubstrate(): BroccoliKanbanSubstrate;
    /**
     * Creates or registers a new board.
     */
    createBoard(boardId: string, title: string, columns?: readonly (KanbanColumn | KanbanColumnDefinition)[], defaultColumn?: KanbanColumn): KanbanBoard;
    /**
     * Lists all boards.
     */
    listBoards(): readonly KanbanBoard[];
    /**
     * Retrieves a board.
     */
    getBoard(boardId?: string): KanbanBoard | undefined;
    /**
     * Creates a new work item task on the board with cycle validation and priority weighting.
     */
    createTask(params: CreateTaskParams): {
        success: boolean;
        task?: KanbanTask;
        error?: string;
    };
    /**
     * Updates an existing task on the board, enforcing transition and cycle rules.
     */
    updateTask(boardId: string | undefined, taskId: string, mutation: KanbanTaskMutation, frameIndex?: number): {
        success: boolean;
        task?: KanbanTask;
        error?: string;
    };
    /**
     * Blocks a task with a typed block kind and reason.
     */
    blockTask(boardId: string | undefined, taskId: string, kind: KanbanBlockKind, reason?: string): {
        success: boolean;
        task?: KanbanTask;
        error?: string;
    };
    /**
     * Unblocks a task, resetting its block state.
     */
    unblockTask(boardId: string | undefined, taskId: string, reason?: string): {
        success: boolean;
        task?: KanbanTask;
        error?: string;
    };
    /**
     * Links two tasks with a typed relation.
     */
    linkTasks(sourceTaskId: string, targetTaskId: string, relationType: KanbanRelationType): {
        success: boolean;
        link?: KanbanTaskLink;
        error?: string;
    };
    /**
     * Unlinks a task relation.
     */
    unlinkTasks(linkId: string): boolean;
    /**
     * Adds a comment to a task.
     */
    addComment(taskId: string, author: string, content: string): {
        success: boolean;
        comment?: KanbanTaskComment;
    };
    /**
     * Retrieves full task details including comments, links, and audit trail events.
     */
    getTaskDetails(taskId: string, boardId?: string): {
        task: KanbanTask;
        boardId: string;
        comments: readonly KanbanTaskComment[];
        events: readonly KanbanTaskEvent[];
        links: readonly KanbanTaskLink[];
    } | undefined;
    /**
     * Lists and filters tasks on a board.
     */
    listTasks(boardId?: string, filter?: KanbanQueryFilter): readonly KanbanTask[];
    /**
     * Groups and sorts tasks into structured swimlanes for visual rendering.
     */
    getGroupedTasks(boardId?: string, groupBy?: KanbanGroupBy, sortBy?: KanbanSortBy, sortDirection?: KanbanSortDirection, filter?: KanbanQueryFilter): readonly KanbanGroupedSwimlane[];
    /**
     * Atomically claims an unblocked task for an assignee and moves to 'in_progress'.
     */
    claimTask(boardId: string | undefined, taskId: string, assignee: string, frameIndex?: number): {
        success: boolean;
        task?: KanbanTask;
        error?: string;
    };
    /**
     * Completes a task and promotes dependent tasks.
     */
    completeTask(boardId: string | undefined, taskId: string, frameIndex?: number): {
        success: boolean;
        task?: KanbanTask;
        error?: string;
    };
    /**
     * Recomputes ready state across all tasks on a board.
     */
    recomputeReady(boardId?: string): {
        promotedTaskIds: string[];
        count: number;
    };
    /**
     * Audits approaching and overdue task deadlines and dispatches SLA alerts.
     */
    checkUpcomingDeadlines(boardId?: string, warningWindowMs?: number): KanbanDeadlinesReport;
    /**
     * Undoes the last mutation on a board.
     */
    undo(boardId?: string): {
        success: boolean;
        restoredTask?: KanbanTask;
    };
    /**
     * Redoes the last undone mutation on a board.
     */
    redo(boardId?: string): {
        success: boolean;
        restoredTask?: KanbanTask;
    };
    /**
     * Retrieves a task along with its full relational hierarchy (blockers, dependents, subtasks, parent).
     */
    getTaskHierarchy(taskId: string, boardId?: string): KanbanTaskHierarchy | undefined;
    /**
     * Computes velocity and throughput metrics for a board.
     */
    getVelocityMetrics(boardId?: string): KanbanVelocityMetrics | undefined;
    /**
     * Performs a bulk update across multiple tasks atomically.
     */
    bulkUpdateTasks(boardId: string | undefined, taskIds: readonly string[], mutation: KanbanTaskMutation, frameIndex?: number): KanbanBulkMutationResult;
    /**
     * Toggles or adds a subtask checklist item on a task.
     */
    toggleSubtaskChecklist(boardId: string | undefined, taskId: string, subtaskId: string, done?: boolean): {
        success: boolean;
        task?: KanbanTask;
        error?: string;
    };
    /**
     * Moves a task from one board to another board.
     */
    moveTaskToBoard(taskId: string, fromBoardId: string, toBoardId: string): {
        success: boolean;
        error?: string;
    };
    /**
     * Automatically balances and assigns ready tasks across available workers.
     */
    autoAssignWorkload(boardId: string | undefined, workerIds: readonly string[]): KanbanWorkloadBalanceResult;
    /**
     * Exports an interactive HTML Kanban board.
     */
    exportHtml(boardId?: string): string;
    /**
     * Exports a board to GitHub-flavored Markdown.
     */
    exportMarkdown(boardId?: string): string;
    /**
     * Exports all tasks on a board to CSV format.
     */
    exportCsv(boardId?: string): string;
    /**
     * Exports all tasks and board configuration to JSON.
     */
    exportJson(boardId?: string): string;
    /**
     * Creates a task pre-populated from an issue template (bug_report, feature_spec, security_fix, refactor).
     */
    createTaskFromTemplate(boardId: string | undefined, templateKind: KanbanIssueTemplateKind, title: string, overrides?: Partial<KanbanTaskMutation>): {
        success: boolean;
        task?: KanbanTask;
        error?: string;
    };
    /**
     * Archives completed tasks on a board.
     */
    archiveCompletedTasks(boardId?: string, cutoffMs?: number): KanbanArchiveResult;
    /**
     * Clones a board structure and optional tasks for a new sprint/milestone.
     */
    cloneBoard(sourceBoardId: string, targetBoardId: string, options?: KanbanCloneBoardOptions): {
        success: boolean;
        error?: string;
    };
    /**
     * Renders visual ASCII / Unicode DAG dependency graph of the board.
     */
    renderDagGraph(boardId?: string): string;
    /**
     * Gathers comprehensive board status metrics and WIP utilization.
     */
    getBoardMetrics(boardId?: string): BoardStatusMetrics | undefined;
}
