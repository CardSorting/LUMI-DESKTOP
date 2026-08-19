/**
 * broccoli-compression-substrate.ts
 *
 * In-memory zero-GC Broccolidb substrate leveraging the Hybrid BroccoliDB Kernel
 * for Context Compaction summaries, pruned tool traces, and SLA health audits (Phase 86 / ADR-038).
 */
import type { CompressedTurnSummary, CompressionBulkMutationResult, CompressionDslQueryFilter, CompressionGroupBy, CompressionGroupedLane, CompressionHealthAuditReport, CompressionMetricsReport, CompressionSortBy, CompressionSortDirection, CompressionStateSnapshot, IBroccoliCompressionSubstrate } from "../../../core/contracts/compression.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliCompressionSubstrate implements IBroccoliCompressionSubstrate {
    private readonly summaries;
    private readonly prunedOutputs;
    private readonly auditLogs;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private summariesTable?;
    private prunedOutputsTable?;
    private auditsTable?;
    constructor(dbKernel?: IBroccoliDatabaseKernel);
    private pushUndoRecord;
    undo(): boolean;
    redo(): boolean;
    recordSummary(summary: CompressedTurnSummary): void;
    getSummary(id: string): CompressedTurnSummary | undefined;
    listSummaries(limit?: number): readonly CompressedTurnSummary[];
    getLatestSummary(): CompressedTurnSummary | undefined;
    recordPrunedOutput(originalChars: number, prunedChars: number, wasPruned: boolean): void;
    auditHealth(): CompressionHealthAuditReport;
    getMetrics(): CompressionMetricsReport;
    getGroupedSummaries(groupBy?: CompressionGroupBy, sortBy?: CompressionSortBy, direction?: CompressionSortDirection): readonly CompressionGroupedLane[];
    querySummariesDsl(query: CompressionDslQueryFilter | string): readonly CompressedTurnSummary[];
    private parseDslQuery;
    bulkPurgeSummaries(summaryIds: readonly string[]): CompressionBulkMutationResult;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(tick?: number): CompressionStateSnapshot;
    importSnapshot(snapshot: CompressionStateSnapshot): void;
    recordAudit(summaryId: string, action: string, operator: string, details: string): void;
    clear(): void;
}
