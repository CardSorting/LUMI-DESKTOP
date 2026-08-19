/**
 * broccoli-preflight-substrate.ts
 *
 * In-memory zero-GC Broccolidb substrate maintaining pre-flight command security scan history,
 * active threat findings, security policy configurations, and circuit breaker metrics (Phase 113 / ADR-089 / Target #79).
 */
import type { IBroccoliPreflightSubstrate, PreflightBulkMutationResult, PreflightDslQueryFilter, PreflightGroupBy, PreflightGroupedLane, PreflightHealthAuditReport, PreflightMetrics, PreflightMetricsReport, PreflightScanResult, PreflightScanResultRow, PreflightSecurityPolicy, PreflightSortBy, PreflightSortDirection, PreflightWorkspaceSnapshot } from "../../../core/contracts/preflight-scanner.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliPreflightSubstrate implements IBroccoliPreflightSubstrate {
    private readonly scans;
    private readonly scanHistory;
    private policy;
    private consecutiveFailures;
    private breakerTripped;
    private totalScans;
    private totalBlocked;
    private totalWarned;
    private totalAllowed;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private scansTable?;
    private auditsTable?;
    constructor(dbKernel?: IBroccoliDatabaseKernel);
    getPolicy(): PreflightSecurityPolicy;
    setPolicy(policy: Partial<PreflightSecurityPolicy>): void;
    private pushUndoRecord;
    undo(): boolean;
    redo(): boolean;
    recordScan(result: PreflightScanResultRow | PreflightScanResult): void;
    getScan(id: string): PreflightScanResultRow | undefined;
    listScans(): readonly PreflightScanResultRow[];
    getScanHistory(): readonly PreflightScanResult[];
    getRecentScans(limit?: number): readonly PreflightScanResult[];
    removeScan(id: string): boolean;
    recordScannerSuccess(): void;
    recordScannerFailure(): void;
    isCircuitBreakerTripped(): boolean;
    resetCircuitBreaker(): void;
    auditHealth(): PreflightHealthAuditReport;
    getMetrics(): PreflightMetrics;
    getMetricsReport(): PreflightMetricsReport;
    getGroupedScans(groupBy?: PreflightGroupBy, sortBy?: PreflightSortBy, direction?: PreflightSortDirection): readonly PreflightGroupedLane[];
    queryScansDsl(query: PreflightDslQueryFilter | string): readonly PreflightScanResultRow[];
    private parseDslQuery;
    bulkPurgeScans(ids: readonly string[]): PreflightBulkMutationResult;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(): PreflightWorkspaceSnapshot;
    createSnapshot(snapshotId: string): PreflightWorkspaceSnapshot;
    importSnapshot(snapshot: PreflightWorkspaceSnapshot): void;
    restoreSnapshot(snapshot: PreflightWorkspaceSnapshot): void;
    clear(): void;
}
