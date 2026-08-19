/**
 * broccoli-skill-linter-substrate.ts
 *
 * In-memory zero-GC Broccolidb substrate for caching skill lint reports, rules,
 * quality metrics, anti-scaffolding logs, and multi-criteria swimlanes (Phase 135 / ADR-111 / Target #75).
 */
import type { IBroccoliSkillLinterSubstrate, SkillLinterBulkMutationResult, SkillLinterConfig, SkillLinterDslQueryFilter, SkillLinterGroupBy, SkillLinterGroupedLane, SkillLinterHealthAuditReport, SkillLinterMetricsReport, SkillLinterSortBy, SkillLinterSortDirection, SkillLinterWorkspaceSnapshot, SkillLintReport } from "../../../core/contracts/skill-linter.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliSkillLinterSubstrate implements IBroccoliSkillLinterSubstrate {
    private config;
    private readonly reports;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private reportsTable?;
    private auditsTable?;
    constructor(dbKernel?: IBroccoliDatabaseKernel);
    setConfig(config: Partial<SkillLinterConfig>): void;
    getConfig(): SkillLinterConfig;
    private pushUndoRecord;
    undo(): boolean;
    redo(): boolean;
    recordReport(report: SkillLintReport): void;
    storeReport(report: SkillLintReport): void;
    getReport(skillName: string): SkillLintReport | undefined;
    listReports(): readonly SkillLintReport[];
    getAllReports(): SkillLintReport[];
    removeReport(skillName: string): boolean;
    auditHealth(): SkillLinterHealthAuditReport;
    getMetrics(): SkillLinterMetricsReport;
    getGroupedReports(groupBy?: SkillLinterGroupBy, sortBy?: SkillLinterSortBy, direction?: SkillLinterSortDirection): readonly SkillLinterGroupedLane[];
    queryReportsDsl(query: SkillLinterDslQueryFilter | string): readonly SkillLintReport[];
    private parseDslQuery;
    bulkPurgeReports(skillNames: readonly string[]): SkillLinterBulkMutationResult;
    bulkPurgeInvalid(): SkillLinterBulkMutationResult;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(): SkillLinterWorkspaceSnapshot;
    createSnapshot(snapshotId: string): SkillLinterWorkspaceSnapshot;
    importSnapshot(snapshot: SkillLinterWorkspaceSnapshot): void;
    restoreSnapshot(snapshot: SkillLinterWorkspaceSnapshot): void;
    clear(): void;
}
