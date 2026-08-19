/**
 * broccoli-prompt-cache-substrate.ts
 *
 * In-memory zero-GC Broccolidb substrate for active prompt cache plans,
 * byte-stable envelopes, and reasoning sanitization audit records (Phase 93 / ADR-045 / Target #82).
 */
import type { ByteStablePromptEnvelope, IBroccoliPromptCacheSubstrate, PromptCacheBreakpointRow, PromptCacheBulkMutationResult, PromptCacheConfig, PromptCacheDslQueryFilter, PromptCacheGroupBy, PromptCacheGroupedLane, PromptCacheHealthAuditReport, PromptCacheMetrics, PromptCacheMetricsReport, PromptCacheSortBy, PromptCacheSortDirection, PromptCacheWorkspaceSnapshot, ReasoningSanitizationResult } from "../../../core/contracts/prompt-cache.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliPromptCacheSubstrate implements IBroccoliPromptCacheSubstrate {
    private config;
    private latestEnvelope?;
    private readonly sanitizationHistory;
    private readonly breakpoints;
    private totalEnvelopesCalculated;
    private totalBreakpointsInserted;
    private totalSanitizedReasonings;
    private estimatedTokensCached;
    private staticPrefixBytesAcc;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private breakpointsTable?;
    private auditsTable?;
    constructor(dbKernel?: IBroccoliDatabaseKernel);
    setConfig(config: Partial<PromptCacheConfig>): void;
    getConfig(): PromptCacheConfig;
    private pushUndoRecord;
    undo(): boolean;
    redo(): boolean;
    setLatestEnvelope(envelope: ByteStablePromptEnvelope): void;
    getLatestEnvelope(): ByteStablePromptEnvelope | undefined;
    recordBreakpoint(row: PromptCacheBreakpointRow): void;
    getBreakpoint(id: string): PromptCacheBreakpointRow | undefined;
    listBreakpoints(): readonly PromptCacheBreakpointRow[];
    removeBreakpoint(id: string): boolean;
    recordSanitization(result: ReasoningSanitizationResult): void;
    getSanitizationHistory(): readonly ReasoningSanitizationResult[];
    auditHealth(): PromptCacheHealthAuditReport;
    getMetrics(): PromptCacheMetrics;
    getMetricsReport(): PromptCacheMetricsReport;
    getGroupedBreakpoints(groupBy?: PromptCacheGroupBy, sortBy?: PromptCacheSortBy, direction?: PromptCacheSortDirection): readonly PromptCacheGroupedLane[];
    queryBreakpointsDsl(query: PromptCacheDslQueryFilter | string): readonly PromptCacheBreakpointRow[];
    private parseDslQuery;
    bulkPurgeBreakpoints(ids: readonly string[]): PromptCacheBulkMutationResult;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(): PromptCacheWorkspaceSnapshot;
    importSnapshot(snapshot: PromptCacheWorkspaceSnapshot): void;
    clear(): void;
}
