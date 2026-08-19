import type { CronBulkMutationResult, CronDslQueryFilter, CronExecutionRecord, CronGroupBy, CronGroupedLane, CronHealthAuditReport, CronJobManifest, CronJobStatus, CronMetricsReport, CronNotificationPreferences, CronSortBy, CronSortDirection, IBroccoliCronSubstrate } from "../../../core/contracts/cron.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
import { AnchoredCronJobManager } from "../../../tooling/extensions/cron/anchored-cron-job-manager.js";
import { CronDesktopNotificationDispatcher } from "../../../tooling/extensions/cron/cron-notification-dispatcher.js";
/**
 * BroccoliCronSubstrate.
 * Absorbed under ADR-016 (AKD-DSO Osmosis Paradigm).
 *
 * Provides zero-GC in-memory substrate caching of scheduled cron jobs,
 * automation blueprints, execution logs, health metrics, and CDC reactivity inside BroccoliDB.
 */
export declare class BroccoliCronSubstrate implements IBroccoliCronSubstrate {
    private readonly jobManager;
    private readonly notificationDispatcher;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private jobsTable?;
    private executionsTable?;
    private notifsTable?;
    constructor(jobManager?: AnchoredCronJobManager, dbKernel?: IBroccoliDatabaseKernel, notificationPreferences?: Partial<CronNotificationPreferences>);
    private initBroccoliDbTables;
    storeJob(job: CronJobManifest): void;
    getJob(jobId: string): CronJobManifest | undefined;
    deleteJob(jobId: string): boolean;
    listJobs(statusFilter?: CronJobStatus): readonly CronJobManifest[];
    recordExecution(record: CronExecutionRecord): void;
    getExecutionHistory(jobId?: string, limit?: number): readonly CronExecutionRecord[];
    clear(): void;
    getJobManager(): AnchoredCronJobManager;
    getNotificationDispatcher(): CronDesktopNotificationDispatcher;
    auditJobHealth(jobId: string): CronHealthAuditReport | null;
    getCronMetrics(): CronMetricsReport;
    getGroupedJobs(groupBy?: CronGroupBy, sortBy?: CronSortBy, direction?: CronSortDirection): readonly CronGroupedLane[];
    parseDslQuery(rawQuery: string): CronDslQueryFilter;
    queryJobsDsl(dslFilterOrQuery: CronDslQueryFilter | string): readonly CronJobManifest[];
    bulkUpdateJobs(jobIds: readonly string[], updates: Partial<Pick<CronJobManifest, "status" | "category" | "intervalMs" | "tags">>): CronBulkMutationResult;
    private recordUndo;
    undo(): boolean;
    redo(): boolean;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportInteractiveHtmlView(activeJobId?: string): string;
}
