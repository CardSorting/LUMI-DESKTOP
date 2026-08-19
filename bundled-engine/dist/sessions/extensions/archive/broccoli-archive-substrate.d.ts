/**
 * broccoli-archive-substrate.ts
 *
 * In-memory zero-GC Broccolidb repository for session export documents and archive manifests
 * (Phase 99 / ADR-053 / Target #70).
 */
import type { ArchiveWorkspaceSnapshot, ExportedDocumentResult, IBroccoliArchiveSubstrate, SessionArchiveBulkMutationResult, SessionArchiveDslQueryFilter, SessionArchiveGroupBy, SessionArchiveGroupedLane, SessionArchiveHealthAuditReport, SessionArchiveManifest, SessionArchiveMetricsReport, SessionArchiveSortBy, SessionArchiveSortDirection } from "../../../core/contracts/session-archive.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliArchiveSubstrate implements IBroccoliArchiveSubstrate {
    private documents;
    private manifests;
    private readonly auditLogs;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private manifestsTable?;
    private documentsTable?;
    private auditsTable?;
    constructor(dbKernel?: IBroccoliDatabaseKernel);
    private pushUndoRecord;
    undo(): boolean;
    redo(): boolean;
    recordArchive(manifestOrDoc: SessionArchiveManifest | ExportedDocumentResult, documentOrSessionId?: ExportedDocumentResult | string, turnCount?: number): SessionArchiveManifest;
    getArchive(archiveId: string): ExportedDocumentResult | undefined;
    getDocument(archiveId: string): ExportedDocumentResult | undefined;
    getManifest(archiveId: string): SessionArchiveManifest | undefined;
    listManifests(): readonly SessionArchiveManifest[];
    getAllManifests(): readonly SessionArchiveManifest[];
    listBySession(sessionId: string): readonly SessionArchiveManifest[];
    getManifestsForSession(sessionId: string): readonly SessionArchiveManifest[];
    purgeArchive(archiveId: string): boolean;
    deleteArchive(archiveId: string): boolean;
    auditHealth(): SessionArchiveHealthAuditReport;
    getMetrics(): SessionArchiveMetricsReport;
    getGroupedArchives(groupBy?: SessionArchiveGroupBy, sortBy?: SessionArchiveSortBy, direction?: SessionArchiveSortDirection): readonly SessionArchiveGroupedLane[];
    queryArchivesDsl(query: SessionArchiveDslQueryFilter | string): readonly SessionArchiveManifest[];
    private parseDslQuery;
    bulkPurgeArchives(archiveIds: readonly string[]): SessionArchiveBulkMutationResult;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(): ArchiveWorkspaceSnapshot;
    importSnapshot(snapshot: ArchiveWorkspaceSnapshot): void;
    private recordAuditRow;
    clear(): void;
}
