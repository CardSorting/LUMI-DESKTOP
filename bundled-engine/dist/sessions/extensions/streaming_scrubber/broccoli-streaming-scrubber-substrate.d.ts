/**
 * broccoli-streaming-scrubber-substrate.ts
 *
 * In-memory zero-GC Broccolidb substrate for caching streaming think scrubber events,
 * session holdback states, metrics, and multi-criteria swimlanes (Phase 137 / ADR-113 / Target #77).
 */
import type { IBroccoliStreamingScrubberSubstrate, StreamingScrubberBulkMutationResult, StreamingScrubberDslQueryFilter, StreamingScrubberEventRow, StreamingScrubberGroupBy, StreamingScrubberGroupedLane, StreamingScrubberHealthAuditReport, StreamingScrubberMetricsReport, StreamingScrubberSortBy, StreamingScrubberSortDirection, StreamingScrubberState, StreamingThinkScrubberConfig, StreamingThinkScrubberMetrics, StreamingThinkScrubberWorkspaceSnapshot } from "../../../core/contracts/streaming-think-scrubber.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliStreamingScrubberSubstrate implements IBroccoliStreamingScrubberSubstrate {
    private config;
    private metrics;
    private readonly sessionStates;
    private readonly events;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private eventsTable?;
    private auditsTable?;
    constructor(dbKernel?: IBroccoliDatabaseKernel);
    setConfig(config: Partial<StreamingThinkScrubberConfig>): void;
    getConfig(): StreamingThinkScrubberConfig;
    getSessionState(sessionId: string): StreamingScrubberState;
    setSessionState(sessionId: string, state: StreamingScrubberState): void;
    resetSession(sessionId: string): void;
    private pushUndoRecord;
    undo(): boolean;
    redo(): boolean;
    recordEvent(event: StreamingScrubberEventRow): void;
    recordDelta(params: {
        suppressed?: boolean;
        blockEntered?: boolean;
        heldBackTail?: boolean;
    }): void;
    recordFlush(): void;
    getEvent(id: string): StreamingScrubberEventRow | undefined;
    listEvents(): readonly StreamingScrubberEventRow[];
    removeEvent(id: string): boolean;
    auditHealth(): StreamingScrubberHealthAuditReport;
    getMetrics(): StreamingThinkScrubberMetrics;
    getMetricsReport(): StreamingScrubberMetricsReport;
    getGroupedEvents(groupBy?: StreamingScrubberGroupBy, sortBy?: StreamingScrubberSortBy, direction?: StreamingScrubberSortDirection): readonly StreamingScrubberGroupedLane[];
    queryEventsDsl(query: StreamingScrubberDslQueryFilter | string): readonly StreamingScrubberEventRow[];
    private parseDslQuery;
    bulkPurgeEvents(ids: readonly string[]): StreamingScrubberBulkMutationResult;
    bulkResetSessions(sessionIds: readonly string[]): StreamingScrubberBulkMutationResult;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(): StreamingThinkScrubberWorkspaceSnapshot;
    createSnapshot(snapshotId: string): StreamingThinkScrubberWorkspaceSnapshot;
    importSnapshot(snapshot: StreamingThinkScrubberWorkspaceSnapshot): void;
    restoreSnapshot(snapshot: StreamingThinkScrubberWorkspaceSnapshot): void;
    clear(): void;
}
