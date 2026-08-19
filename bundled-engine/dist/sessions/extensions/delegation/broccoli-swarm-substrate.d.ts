import type { DelegationOutcome, IBroccoliSwarmSubstrate, SwarmBulkMutationResult, SwarmDslQueryFilter, SwarmGroupBy, SwarmGroupedLane, SwarmHealthAuditReport, SwarmMetricsReport, SwarmNotificationPreferences, SwarmSortBy, SwarmSortDirection, SwarmTaskManifest, SwarmTaskStatus } from "../../../core/contracts/delegation.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
import { SwarmDesktopNotificationDispatcher } from "../../../tooling/extensions/delegation/swarm-notification-dispatcher.js";
/**
 * BroccoliSwarmSubstrate.
 * Absorbed under ADR-015 (AKD-DSO Osmosis Paradigm).
 *
 * Coordinates in-memory caching, BroccoliDB typed tables, DAG resolution,
 * multi-agent performance telemetry, and Change Data Capture for Autonomous Swarms.
 */
export declare class BroccoliSwarmSubstrate implements IBroccoliSwarmSubstrate {
    private readonly tasks;
    private readonly outcomes;
    private readonly notificationDispatcher;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_OUTCOMES;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private tasksTable?;
    private outcomesTable?;
    private notifsTable?;
    constructor(dbKernel?: IBroccoliDatabaseKernel, notificationPreferences?: Partial<SwarmNotificationPreferences>);
    private initBroccoliDbTables;
    storeTask(task: SwarmTaskManifest): void;
    getTask(taskId: string): SwarmTaskManifest | undefined;
    deleteTask(taskId: string): boolean;
    listTasks(statusFilter?: SwarmTaskStatus): readonly SwarmTaskManifest[];
    recordOutcome(outcome: DelegationOutcome): void;
    getOutcomes(taskId?: string, limit?: number): readonly DelegationOutcome[];
    clear(): void;
    getNotificationDispatcher(): SwarmDesktopNotificationDispatcher;
    auditSwarmHealth(parentTaskId?: string): SwarmHealthAuditReport;
    getSwarmMetrics(): SwarmMetricsReport;
    getGroupedTasks(groupBy?: SwarmGroupBy, sortBy?: SwarmSortBy, direction?: SwarmSortDirection): readonly SwarmGroupedLane[];
    parseDslQuery(rawQuery: string): SwarmDslQueryFilter;
    queryTasksDsl(dslFilterOrQuery: SwarmDslQueryFilter | string): readonly SwarmTaskManifest[];
    bulkUpdateTasks(taskIds: readonly string[], updates: Partial<Pick<SwarmTaskManifest, "status" | "tags">>): SwarmBulkMutationResult;
    private recordUndo;
    undo(): boolean;
    redo(): boolean;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportInteractiveHtmlView(parentTaskId?: string): string;
}
