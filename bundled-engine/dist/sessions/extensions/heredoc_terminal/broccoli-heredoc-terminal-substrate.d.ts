/**
 * broccoli-heredoc-terminal-substrate.ts
 *
 * In-memory Hybrid BroccoliDB substrate repository maintaining sanitization event logs,
 * safety evaluation verdicts, diagnostic histories, swimlanes, and SLA health audits
 * (Phase 110 / ADR-086 / Target #86).
 */
import type { HeredocSanitizationLogRecord, TerminalExecutionDiagnostics, HeredocTerminalWorkspaceSnapshot, CommandSafetyClassification, HeredocSanitizationResult, HeredocTerminalConfig, HeredocSanitizationRow, HeredocTerminalHealthAuditReport, HeredocTerminalMetricsReport, HeredocTerminalGroupBy, HeredocTerminalSortBy, HeredocTerminalSortDirection, HeredocTerminalGroupedLane, HeredocTerminalDslQueryFilter, HeredocTerminalBulkMutationResult, IBroccoliHeredocTerminalSubstrate } from "../../../core/contracts/heredoc-terminal.contracts.js";
export declare class BroccoliHeredocTerminalSubstrate implements IBroccoliHeredocTerminalSubstrate {
    private config;
    private readonly sanitizationLogs;
    private readonly diagnosticsLogs;
    private readonly rawSanitizations;
    private readonly rawDiagnostics;
    private totalSanitizations;
    private totalMaskedBodies;
    private totalDangerousCommandsBlocked;
    private totalDiagnosticsGenerated;
    private readonly undoStack;
    private readonly redoStack;
    private readonly MAX_UNDO_DEPTH;
    constructor(config?: Partial<HeredocTerminalConfig>);
    private pushUndoRecord;
    undo(): boolean;
    redo(): boolean;
    recordSanitization(record: HeredocSanitizationLogRecord, originalCommand?: string, sanitizedCommand?: string): void;
    recordResult(result: HeredocSanitizationResult, safety: CommandSafetyClassification): void;
    recordDiagnostic(diag: TerminalExecutionDiagnostics): void;
    recordDiagnostics(diag: TerminalExecutionDiagnostics): void;
    getRecentLogs(limit?: number): readonly HeredocSanitizationLogRecord[];
    getRecentDiagnostics(limit?: number): readonly TerminalExecutionDiagnostics[];
    getConfig(): HeredocTerminalConfig;
    updateConfig(patch: Partial<HeredocTerminalConfig>): void;
    clear(): void;
    exportSnapshot(): HeredocTerminalWorkspaceSnapshot;
    createSnapshot(snapshotId: string): HeredocTerminalWorkspaceSnapshot;
    importSnapshot(snapshot: HeredocTerminalWorkspaceSnapshot): void;
    auditHealth(): HeredocTerminalHealthAuditReport;
    getMetricsReport(): HeredocTerminalMetricsReport;
    getMetrics(): {
        totalSanitizations: number;
        totalMaskedBodies: number;
        totalDangerousCommandsBlocked: number;
        totalDiagnosticsGenerated: number;
        loggedSanitizationsCount: number;
        loggedDiagnosticsCount: number;
    };
    getGroupedRecords(groupBy?: HeredocTerminalGroupBy, sortBy?: HeredocTerminalSortBy, direction?: HeredocTerminalSortDirection): readonly HeredocTerminalGroupedLane[];
    queryRecordsDsl(query: HeredocTerminalDslQueryFilter | string): readonly HeredocSanitizationRow[];
    bulkPurgeRecords(recordIds: readonly string[]): HeredocTerminalBulkMutationResult;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
}
