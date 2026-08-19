/**
 * broccoli-deadline-substrate.ts
 *
 * In-memory Broccolidb repository storing ESTOP sentinel state, deadline execution leases,
 * timeout policies, and audit ledgers (Phase 125 / ADR-101 / Target #58).
 */
import type { DeadlineAuditRow, DeadlineBulkMutationResult, DeadlineConfig, DeadlineDslQueryFilter, DeadlineGroupBy, DeadlineGroupedLane, DeadlineHealthAuditReport, DeadlineLease, DeadlineLeaseStatus, DeadlineMetrics, DeadlineMetricsReport, DeadlineOutcome, DeadlineSortBy, DeadlineSortDirection, DeadlineWorkspaceSnapshot, EstopState, IBroccoliDeadlineSubstrate } from "../../../core/contracts/deadline.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliDeadlineSubstrate implements IBroccoliDeadlineSubstrate {
    private config;
    private estopState;
    private readonly leases;
    private readonly auditLogs;
    private totalExecutions;
    private timeoutsEncountered;
    private estopEngagements;
    private estopRejections;
    private activeLeasesCount;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private leasesTable?;
    private timeoutsTable?;
    private estopTable?;
    private auditsTable?;
    constructor(initialConfig?: Partial<DeadlineConfig>, dbKernel?: IBroccoliDatabaseKernel);
    private initBroccoliDbTables;
    setConfig(config: Partial<DeadlineConfig>): void;
    getConfig(): DeadlineConfig;
    getEstopState(): EstopState;
    setEstop(engaged: boolean, reason?: string, engagedBy?: string, targetScope?: string): void;
    acquireLease(actionName: string, timeoutMs: number, agentId?: string, metadata?: Record<string, unknown>): DeadlineLease;
    renewLease(leaseId: string, extensionMs: number): DeadlineLease | undefined;
    releaseLease(leaseId: string, outcome?: DeadlineOutcome, durationMs?: number): boolean;
    abortLease(leaseId: string, reason?: string): boolean;
    getLease(leaseId: string): DeadlineLease | undefined;
    listLeases(statusFilter?: DeadlineLeaseStatus): readonly DeadlineLease[];
    recordExecutionStart(): void;
    recordExecutionEnd(timedOut?: boolean): void;
    recordEstopRejection(): void;
    recordAudit(action: string, operator: string, reason: string): void;
    getAuditLogs(limit?: number): readonly DeadlineAuditRow[];
    getMetrics(): DeadlineMetrics;
    auditDeadlineHealth(): DeadlineHealthAuditReport;
    getDeadlineMetrics(): DeadlineMetricsReport;
    getGroupedDeadlines(groupBy?: DeadlineGroupBy, sortBy?: DeadlineSortBy, direction?: DeadlineSortDirection): readonly DeadlineGroupedLane[];
    parseDslQuery(rawQuery: string): DeadlineDslQueryFilter;
    queryDeadlinesDsl(query: DeadlineDslQueryFilter | string): readonly DeadlineLease[];
    bulkReleaseLeases(leaseIds: readonly string[]): DeadlineBulkMutationResult;
    private recordUndo;
    undo(): boolean;
    redo(): boolean;
    createSnapshot(snapshotId: string): DeadlineWorkspaceSnapshot;
    restoreSnapshot(snapshot: DeadlineWorkspaceSnapshot): void;
    clear(): void;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportInteractiveHtmlView(): string;
}
