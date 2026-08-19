/**
 * broccoli-terminal-cleaner-substrate.ts
 *
 * In-memory zero-GC Broccolidb substrate for caching terminal cleaner events,
 * sanitization metrics, binary asset safeguards, and multi-criteria swimlanes (Phase 136 / ADR-112 / Target #76).
 */
import type { IBroccoliTerminalCleanerSubstrate, TerminalCleanEventRow, TerminalCleanerBulkMutationResult, TerminalCleanerConfig, TerminalCleanerDslQueryFilter, TerminalCleanerGroupBy, TerminalCleanerGroupedLane, TerminalCleanerHealthAuditReport, TerminalCleanerMetricsReport, TerminalCleanerSortBy, TerminalCleanerSortDirection, TerminalCleanerWorkspaceSnapshot } from "../../../core/contracts/terminal-cleaner.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliTerminalCleanerSubstrate implements IBroccoliTerminalCleanerSubstrate {
    private config;
    private readonly events;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private totalFastPathPasses;
    private totalOpaqueDocumentWritesBlocked;
    private readonly dbKernel?;
    private eventsTable?;
    private auditsTable?;
    constructor(dbKernel?: IBroccoliDatabaseKernel);
    setConfig(config: Partial<TerminalCleanerConfig>): void;
    getConfig(): TerminalCleanerConfig;
    private pushUndoRecord;
    undo(): boolean;
    redo(): boolean;
    recordEvent(event: TerminalCleanEventRow): void;
    recordClean(params: {
        ansiStrippedCount?: number;
        controlFilteredCount?: number;
        fastPath?: boolean;
        durationMs?: number;
    }): void;
    recordBlockedOpaqueWrite(): void;
    getEvent(id: string): TerminalCleanEventRow | undefined;
    listEvents(): readonly TerminalCleanEventRow[];
    removeEvent(id: string): boolean;
    auditHealth(): TerminalCleanerHealthAuditReport;
    getMetrics(): TerminalCleanerMetricsReport;
    getGroupedEvents(groupBy?: TerminalCleanerGroupBy, sortBy?: TerminalCleanerSortBy, direction?: TerminalCleanerSortDirection): readonly TerminalCleanerGroupedLane[];
    queryEventsDsl(query: TerminalCleanerDslQueryFilter | string): readonly TerminalCleanEventRow[];
    private parseDslQuery;
    bulkPurgeEvents(ids: readonly string[]): TerminalCleanerBulkMutationResult;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(): TerminalCleanerWorkspaceSnapshot;
    createSnapshot(snapshotId: string): TerminalCleanerWorkspaceSnapshot;
    importSnapshot(snapshot: TerminalCleanerWorkspaceSnapshot): void;
    restoreSnapshot(snapshot: TerminalCleanerWorkspaceSnapshot): void;
    clear(): void;
}
