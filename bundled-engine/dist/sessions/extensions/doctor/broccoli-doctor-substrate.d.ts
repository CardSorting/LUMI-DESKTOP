/**
 * broccoli-doctor-substrate.ts
 *
 * In-memory zero-GC Broccolidb repository for diagnostic reports, session salvage audit records,
 * and live health probe metrics (Phase 97 / ADR-049 / Target #68).
 */
import type { DiagnosticDoctorBulkMutationResult, DiagnosticDoctorDslQueryFilter, DiagnosticDoctorGroupBy, DiagnosticDoctorGroupedLane, DiagnosticDoctorHealthAuditReport, DiagnosticDoctorMetricsReport, DiagnosticDoctorSortBy, DiagnosticDoctorSortDirection, DoctorWorkspaceSnapshot, IBroccoliDoctorSubstrate, SessionSalvageReport, SystemDiagnosticReport } from "../../../core/contracts/diagnostic-doctor.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliDoctorSubstrate implements IBroccoliDoctorSubstrate {
    private reports;
    private salvages;
    private readonly auditLogs;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private reportsTable?;
    private checksTable?;
    private salvagesTable?;
    private auditsTable?;
    constructor(dbKernel?: IBroccoliDatabaseKernel);
    private pushUndoRecord;
    undo(): boolean;
    redo(): boolean;
    recordReport(report: SystemDiagnosticReport): void;
    getReport(reportId: string): SystemDiagnosticReport | undefined;
    listReports(): readonly SystemDiagnosticReport[];
    getLatestReport(): SystemDiagnosticReport | undefined;
    recordSalvage(salvage: SessionSalvageReport): void;
    listSalvages(): readonly SessionSalvageReport[];
    getSalvages(): readonly SessionSalvageReport[];
    getSalvage(sessionId: string): SessionSalvageReport | undefined;
    auditHealth(): DiagnosticDoctorHealthAuditReport;
    getMetrics(): DiagnosticDoctorMetricsReport;
    getGroupedReports(groupBy?: DiagnosticDoctorGroupBy, sortBy?: DiagnosticDoctorSortBy, direction?: DiagnosticDoctorSortDirection): readonly DiagnosticDoctorGroupedLane[];
    queryReportsDsl(query: DiagnosticDoctorDslQueryFilter | string): readonly SystemDiagnosticReport[];
    private parseDslQuery;
    bulkPurgeReports(reportIds: readonly string[]): DiagnosticDoctorBulkMutationResult;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(): DoctorWorkspaceSnapshot;
    importSnapshot(snapshot: DoctorWorkspaceSnapshot): void;
    private recordAuditRow;
    clear(): void;
}
