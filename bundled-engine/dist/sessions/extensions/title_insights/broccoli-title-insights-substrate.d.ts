/**
 * broccoli-title-insights-substrate.ts
 *
 * In-memory zero-GC Broccolidb repository for Two-Stage Epistemic Session Title Generation,
 * Provenance Ledger, Token Economics, Activity Logs & Multi-Dimensional Analytics (Target #42 / Phase 109 / ADR-085).
 */
import type { ConversationInsightsReport, IBroccoliTitleInsightsSubstrate, SessionActivityEvent, SessionTitleRecord, TitleInsightsBulkMutationResult, TitleInsightsDslQueryFilter, TitleInsightsGroupBy, TitleInsightsGroupedLane, TitleInsightsHealthAuditReport, TitleInsightsMetricsReport, TitleInsightsSortBy, TitleInsightsSortDirection, TitleInsightsWorkspaceSnapshot } from "../../../core/contracts/title-insights.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliTitleInsightsSubstrate implements IBroccoliTitleInsightsSubstrate {
    private readonly titles;
    private readonly events;
    private readonly auditLogs;
    private totalTitlesGeneratedCount;
    private totalInsightsGeneratedCount;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private titlesTable?;
    private eventsTable?;
    private summariesTable?;
    private auditsTable?;
    constructor(dbKernel?: IBroccoliDatabaseKernel);
    private pushUndoRecord;
    undo(): boolean;
    redo(): boolean;
    getTitle(sessionId: string): SessionTitleRecord | undefined;
    listTitles(): readonly SessionTitleRecord[];
    getAllTitles(): readonly SessionTitleRecord[];
    setTitle(record: SessionTitleRecord): void;
    recordTitle(record: SessionTitleRecord): boolean;
    deleteTitle(sessionId: string): boolean;
    recordActivity(event: SessionActivityEvent): void;
    recordActivityEvent(event: SessionActivityEvent): void;
    listActivityEvents(sessionId?: string): readonly SessionActivityEvent[];
    getActivities(cutoffTimestamp?: number, sourceFilter?: string): readonly SessionActivityEvent[];
    generateInsightsReport(dateRangeDays?: number, sourceFilter?: string): ConversationInsightsReport;
    generateInsights(days?: number, sourceFilter?: string): ConversationInsightsReport;
    private categorizeTool;
    private createEmptyReport;
    auditHealth(): TitleInsightsHealthAuditReport;
    getMetrics(): TitleInsightsMetricsReport;
    getGroupedTitles(groupBy?: TitleInsightsGroupBy, sortBy?: TitleInsightsSortBy, direction?: TitleInsightsSortDirection): readonly TitleInsightsGroupedLane[];
    queryTitlesDsl(query: TitleInsightsDslQueryFilter | string): readonly SessionTitleRecord[];
    private parseDslQuery;
    bulkPurgeTitles(sessionIds: readonly string[]): TitleInsightsBulkMutationResult;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(): TitleInsightsWorkspaceSnapshot;
    importSnapshot(snapshot: TitleInsightsWorkspaceSnapshot): void;
    recordAudit(sessionId: string, action: string, operator: string, details: string): void;
    clear(): void;
}
