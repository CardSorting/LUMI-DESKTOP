import type { CronBulkMutationResult, CronDslQueryFilter, CronExecutionRecord, CronGroupBy, CronGroupedLane, CronHealthAuditReport, CronJobManifest, CronJobStatus, CronMetricsReport, CronSortBy, CronSortDirection, ICronScheduler } from "../../../core/contracts/cron.contracts.js";
import { CronLifecycleGuard } from "./cron-lifecycle-guard.js";
import { BroccoliCronSubstrate } from "../../../sessions/extensions/cron/broccoli-cron-substrate.js";
import { CronDesktopNotificationDispatcher } from "../../../tooling/extensions/cron/cron-notification-dispatcher.js";
/**
 * MonolithCronScheduler.
 * Absorbed under ADR-016 (AKD-DSO Osmosis Paradigm).
 *
 * Coordinates frame-tick and timestamp synchronized background job execution,
 * ensuring zero-drift scheduling, lifecycle guard enforcement, and atomic outcome logging.
 */
export declare class MonolithCronScheduler implements ICronScheduler {
    private readonly substrate;
    private readonly lifecycleGuard;
    private currentTick;
    constructor(substrate?: BroccoliCronSubstrate, lifecycleGuard?: CronLifecycleGuard);
    setCurrentTick(tick: number): void;
    registerJob(manifestInput: Omit<CronJobManifest, "status" | "totalRuns" | "createdTick">): CronJobManifest;
    triggerJob(jobId: string): Promise<CronExecutionRecord>;
    pauseJob(jobId: string): boolean;
    resumeJob(jobId: string): boolean;
    deleteJob(jobId: string): boolean;
    getJob(jobId: string): CronJobManifest | undefined;
    listJobs(statusFilter?: CronJobStatus): readonly CronJobManifest[];
    evaluateTick(currentTick: number, nowMs?: number): Promise<readonly CronExecutionRecord[]>;
    getSubstrate(): BroccoliCronSubstrate;
    auditJobHealth(jobId: string): CronHealthAuditReport | null;
    getCronMetrics(): CronMetricsReport;
    getGroupedJobs(groupBy?: CronGroupBy, sortBy?: CronSortBy, direction?: CronSortDirection): readonly CronGroupedLane[];
    queryJobsDsl(query: CronDslQueryFilter | string): readonly CronJobManifest[];
    bulkUpdateJobs(jobIds: readonly string[], updates: Partial<Pick<CronJobManifest, "status" | "category" | "intervalMs" | "tags">>): CronBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    getNotificationDispatcher(): CronDesktopNotificationDispatcher;
    exportInteractiveHtmlView(jobId?: string): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
}
