/**
 * broccoli-evidence-substrate.ts
 *
 * In-memory zero-GC Broccolidb repository for verification evidence records,
 * stop-gate evaluations, and modified file ledgers (Phase 92 / ADR-044 / Target #73).
 */
import type { IBroccoliEvidenceSubstrate, VerificationEvidenceBulkMutationResult, VerificationEvidenceDslQueryFilter, VerificationEvidenceGroupBy, VerificationEvidenceGroupedLane, VerificationEvidenceHealthAuditReport, VerificationEvidenceMetricsReport, VerificationEvidenceRecord, VerificationEvidenceSortBy, VerificationEvidenceSortDirection, VerificationEvidenceWorkspaceSnapshot } from "../../../core/contracts/verification-evidence.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliEvidenceSubstrate implements IBroccoliEvidenceSubstrate {
    private records;
    private readonly recordsById;
    private readonly modifiedFiles;
    private readonly auditLogs;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private evidenceTable?;
    private auditsTable?;
    constructor(dbKernel?: IBroccoliDatabaseKernel);
    private pushUndoRecord;
    undo(): boolean;
    redo(): boolean;
    recordEvidence(evidence: VerificationEvidenceRecord): void;
    addRecord(record: VerificationEvidenceRecord): void;
    getEvidence(id: string): VerificationEvidenceRecord | undefined;
    listEvidence(): readonly VerificationEvidenceRecord[];
    getRecords(): readonly VerificationEvidenceRecord[];
    getLatestEvidence(): VerificationEvidenceRecord | undefined;
    deleteEvidence(id: string): boolean;
    trackModifiedFile(filePath: string): void;
    addModifiedFile(filePath: string): void;
    getModifiedFiles(): readonly string[];
    clearModifiedFiles(): void;
    auditHealth(): VerificationEvidenceHealthAuditReport;
    getMetrics(): VerificationEvidenceMetricsReport;
    getGroupedEvidence(groupBy?: VerificationEvidenceGroupBy, sortBy?: VerificationEvidenceSortBy, direction?: VerificationEvidenceSortDirection): readonly VerificationEvidenceGroupedLane[];
    queryEvidenceDsl(query: VerificationEvidenceDslQueryFilter | string): readonly VerificationEvidenceRecord[];
    private parseDslQuery;
    bulkPurgeEvidence(evidenceIds: readonly string[]): VerificationEvidenceBulkMutationResult;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(): VerificationEvidenceWorkspaceSnapshot;
    importSnapshot(snapshot: VerificationEvidenceWorkspaceSnapshot): void;
    clear(): void;
}
