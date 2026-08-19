/**
 * broccoli-kanban-substrate.ts
 *
 * In-memory & BroccoliDB Table-backed substrate for multi-board workflows, rich task entities,
 * task link DAGs, comments, audit trails, desktop notifications, and multi-agent issue coordination (ADR-118).
 */
import type { KanbanBoard, KanbanBulkMutationResult, KanbanColumn, KanbanColumnDefinition, KanbanDeadlinesReport, KanbanGroupedSwimlane, KanbanGroupBy, KanbanNotificationPreferences, KanbanPriority, KanbanQueryFilter, KanbanSortBy, KanbanSortDirection, KanbanTask, KanbanTaskComment, KanbanTaskEvent, KanbanTaskHierarchy, KanbanTaskLink, KanbanTaskMutation, KanbanVelocityMetrics, KanbanWorkspaceSnapshot, KanbanWorkloadBalanceResult, KanbanArchiveResult, KanbanCloneBoardOptions, KanbanIssueTemplateKind } from "../../../core/contracts/kanban.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
import { KanbanDesktopNotificationDispatcher } from "../../../tooling/extensions/kanban/kanban-notification-dispatcher.js";
export interface KanbanTransitionRecord {
    readonly boardId: string;
    readonly taskId: string;
    readonly fromColumn: KanbanColumn;
    readonly toColumn: KanbanColumn;
    readonly frameIndex: number;
    readonly timestamp: number;
}
export declare class BroccoliKanbanSubstrate {
    private boards;
    private links;
    private comments;
    private events;
    private transitionHistory;
    private readonly undoStack;
    private readonly redoStack;
    private readonly notificationDispatcher;
    private kernel?;
    private boardsTable?;
    private tasksTable?;
    private linksTable?;
    private commentsTable?;
    private eventsTable?;
    private static readonly MAX_HISTORY;
    private static readonly MAX_UNDO_STACK;
    constructor(kernel?: IBroccoliDatabaseKernel, notificationPrefs?: Partial<KanbanNotificationPreferences>);
    /**
     * Attaches a BroccoliDB Kernel and configures typed tables & indices.
     */
    attachKernel(kernel: IBroccoliDatabaseKernel): void;
    getNotificationDispatcher(): KanbanDesktopNotificationDispatcher;
    /**
     * Helper to derive numeric priority weight.
     */
    static getPriorityWeight(priority: KanbanPriority): number;
    /**
     * Creates a new board in the substrate.
     */
    createBoard(boardId: string, title: string, columns?: readonly (KanbanColumn | KanbanColumnDefinition)[], defaultColumn?: KanbanColumn): KanbanBoard;
    /**
     * Retrieves a board by ID.
     */
    getBoard(boardId?: string): KanbanBoard | undefined;
    /**
     * Lists all boards.
     */
    listBoards(): readonly KanbanBoard[];
    /**
     * Adds a task to a board.
     */
    addTask(boardId: string | undefined, task: KanbanTask): boolean;
    /**
     * Retrieves a task by board ID and task ID.
     */
    getTask(boardId: string | undefined, taskId: string): KanbanTask | undefined;
    /**
     * Searches for a task across all boards.
     */
    findTaskAcrossBoards(taskId: string): {
        boardId: string;
        task: KanbanTask;
    } | undefined;
    /**
     * Updates an existing task on a board.
     */
    updateTask(boardId: string | undefined, taskId: string, mutation: KanbanTaskMutation, frameIndex?: number): KanbanTask | undefined;
    /**
     * Undoes the last task mutation.
     */
    undoMutation(boardId?: string): {
        success: boolean;
        restoredTask?: KanbanTask;
    };
    /**
     * Redoes the last undone mutation.
     */
    redoMutation(boardId?: string): {
        success: boolean;
        restoredTask?: KanbanTask;
    };
    /**
     * Deletes a task from a board.
     */
    deleteTask(boardId: string | undefined, taskId: string): boolean;
    /**
     * Adds a task link (dependency/relation).
     */
    addLink(link: KanbanTaskLink): boolean;
    /**
     * Removes a task link by ID.
     */
    removeLink(linkId: string): boolean;
    /**
     * Retrieves all links associated with a task.
     */
    getTaskLinks(taskId: string): readonly KanbanTaskLink[];
    /**
     * Adds a comment to a task.
     */
    addComment(comment: KanbanTaskComment): void;
    /**
     * Retrieves all comments for a task.
     */
    getTaskComments(taskId: string): readonly KanbanTaskComment[];
    /**
     * Records an audit event for a task.
     */
    recordEvent(event: KanbanTaskEvent): void;
    /**
     * Retrieves all audit events for a task.
     */
    getTaskEvents(taskId: string): readonly KanbanTaskEvent[];
    /**
     * Records a task column transition.
     */
    private recordTransition;
    /**
     * Queries tasks on a board by filter.
     */
    queryTasks(boardId?: string, filter?: KanbanQueryFilter): readonly KanbanTask[];
    /**
     * Groups and sorts tasks for swimlane/grid presentation.
     */
    getGroupedTasks(boardId?: string, groupBy?: KanbanGroupBy, sortBy?: KanbanSortBy, sortDirection?: KanbanSortDirection, filter?: KanbanQueryFilter): readonly KanbanGroupedSwimlane[];
    /**
     * Scans for approaching due dates and SLA deadlines.
     */
    scanDeadlines(boardId?: string, warningWindowMs?: number): KanbanDeadlinesReport;
    /**
     * Retrieves a task along with its full relational hierarchy (direct blockers, dependents, subtasks, parent).
     */
    getTaskWithHierarchy(boardId: string | undefined, taskId: string): KanbanTaskHierarchy | undefined;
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
    toggleSubtaskChecklist(boardId: string | undefined, taskId: string, subtaskId: string, done?: boolean): KanbanTask | undefined;
    /**
     * Moves a task from one board to another board.
     */
    moveTaskToBoard(taskId: string, fromBoardId: string, toBoardId: string): boolean;
    /**
     * Automatically balances and assigns unassigned ready/todo tasks across workers evenly.
     */
    autoAssignWorkload(boardId: string | undefined, workerIds: readonly string[]): KanbanWorkloadBalanceResult;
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
     * Creates a task pre-populated from a specialized issue template (bug, feature, security, refactor).
     */
    createTaskFromTemplate(boardId: string | undefined, templateKind: KanbanIssueTemplateKind, title: string, overrides?: Partial<KanbanTaskMutation>): KanbanTask | undefined;
    /**
     * Archives completed (done) tasks on a board to maintain a clutter-free active workspace.
     */
    archiveCompletedTasks(boardId?: string, cutoffMs?: number): KanbanArchiveResult;
    /**
     * Clones a board configuration, columns, and optionally tasks for a new sprint/milestone.
     */
    cloneBoard(sourceBoardId: string, targetBoardId: string, options?: KanbanCloneBoardOptions): boolean;
    /**
     * Renders an ASCII / Unicode DAG dependency graph of the board's tasks.
     */
    renderDagGraph(boardId?: string): string;
    /**
     * Gets transition history, optionally filtered by boardId.
     */
    getTransitions(boardId?: string): readonly KanbanTransitionRecord[];
    /**
     * Gets the recent transition history.
     */
    getTransitionHistory(): readonly KanbanTransitionRecord[];
    /**
     * Creates an immutable snapshot of all boards, links, comments, and events.
     */
    createWorkspaceSnapshot(): KanbanWorkspaceSnapshot;
    exportSnapshot(): KanbanWorkspaceSnapshot;
    /**
     * Restores substrate state from a snapshot.
     */
    restoreWorkspaceSnapshot(snapshot: KanbanWorkspaceSnapshot): void;
    importSnapshot(snapshot: KanbanWorkspaceSnapshot): void;
    /**
     * Clears all state (primarily for test teardown).
     */
    clear(): void;
    /**
     * Converts a domain KanbanTask entity to a BroccoliDb Table Row record.
     */
    private taskToRow;
    /**
     * Exports an interactive, ultra-responsive HTML webview of the Kanban Board.
     */
    exportInteractiveHtmlView(boardId?: string): string;
}
