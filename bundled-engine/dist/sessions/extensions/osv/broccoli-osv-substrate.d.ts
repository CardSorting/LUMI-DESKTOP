/**
 * broccoli-osv-substrate.ts
 *
 * In-memory zero-GC Broccolidb substrate storing OSV malware advisory cache,
 * custom blocked packages, scan audit trails, and telemetry metrics (Phase 128 / ADR-104 / Target #81).
 */
import type { IBroccoliOsvSubstrate, OsvAuditRow, OsvBulkMutationResult, OsvDslQueryFilter, OsvGroupBy, OsvGroupedLane, OsvHealthAuditReport, OsvMetricsReport, OsvScannerConfig, OsvScannerMetrics, OsvScannerWorkspaceSnapshot, OsvScanResult, OsvScanResultRow, OsvSortBy, OsvSortDirection, ParsedPackageTarget } from "../../../core/contracts/osv-scanner.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliOsvSubstrate implements IBroccoliOsvSubstrate {
    private config;
    private readonly cache;
    private readonly customBlocked;
    private readonly scans;
    private readonly audits;
    private metrics;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private scansTable?;
    private auditsTable?;
    constructor(dbKernel?: IBroccoliDatabaseKernel);
    setConfig(config: Partial<OsvScannerConfig>): void;
    getConfig(): OsvScannerConfig;
    private pushUndoRecord;
    undo(): boolean;
    redo(): boolean;
    makeCacheKey(pkg: ParsedPackageTarget): string;
    getCachedResult(pkg: ParsedPackageTarget, now?: number): OsvScanResult | undefined;
    setCachedResult(pkg: ParsedPackageTarget, result: OsvScanResult, now?: number): void;
    pruneExpired(now?: number): void;
    clearCache(): void;
    addCustomBlockedPackage(pkg: ParsedPackageTarget): void;
    isCustomBlocked(pkg: ParsedPackageTarget): boolean;
    getCustomBlockedPackages(): ParsedPackageTarget[];
    recordScan(result: OsvScanResult | OsvScanResultRow): void;
    recordNetworkFailure(): void;
    getScan(id: string): OsvScanResultRow | undefined;
    listScans(): readonly OsvScanResultRow[];
    getScanResults(): readonly OsvScanResultRow[];
    listAudits(): readonly OsvAuditRow[];
    getAudits(): readonly OsvAuditRow[];
    removeScan(id: string): boolean;
    auditHealth(): OsvHealthAuditReport;
    getMetrics(): OsvScannerMetrics;
    getMetricsReport(): OsvMetricsReport;
    getGroupedScans(groupBy?: OsvGroupBy, sortBy?: OsvSortBy, direction?: OsvSortDirection): readonly OsvGroupedLane[];
    queryScansDsl(query: OsvDslQueryFilter | string): readonly OsvScanResultRow[];
    private parseDslQuery;
    bulkPurgeScans(ids: readonly string[]): OsvBulkMutationResult;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(): OsvScannerWorkspaceSnapshot;
    createSnapshot(snapshotId: string): OsvScannerWorkspaceSnapshot;
    importSnapshot(snapshot: OsvScannerWorkspaceSnapshot): void;
    restoreSnapshot(snapshot: OsvScannerWorkspaceSnapshot): void;
    clear(): void;
}
