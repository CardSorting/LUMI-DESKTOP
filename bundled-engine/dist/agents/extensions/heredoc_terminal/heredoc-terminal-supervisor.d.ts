/**
 * heredoc-terminal-supervisor.ts
 *
 * Master supervisor coordinating pre-execution command sanitization, safety evaluation,
 * script heredoc wrapping, actionable terminal diagnostics, SLA health audits, and rollback recovery
 * (Phase 110 / ADR-086 / Target #86).
 */
import type { BroccoliHeredocTerminalSubstrate } from "../../../sessions/extensions/heredoc_terminal/broccoli-heredoc-terminal-substrate.js";
import type { DeterministicHeredocSanitizer } from "./deterministic-heredoc-sanitizer.js";
import type { TerminalDiagnosticsEngine } from "./terminal-diagnostics-engine.js";
import type { HeredocSanitizationResult, CommandSafetyClassification, ScriptHeredocOptions, ScriptHeredocResult, TerminalExecutionDiagnostics, HeredocTerminalHealthAuditReport, HeredocTerminalMetricsReport, HeredocTerminalGroupedLane, HeredocTerminalGroupBy, HeredocTerminalSortBy, HeredocTerminalSortDirection, HeredocTerminalDslQueryFilter, HeredocSanitizationRow, HeredocTerminalBulkMutationResult, HeredocTerminalConfig } from "../../../core/contracts/heredoc-terminal.contracts.js";
export declare class HeredocTerminalSupervisor {
    private readonly substrate;
    private readonly sanitizer;
    private readonly diagnosticsEngine;
    constructor(substrate: BroccoliHeredocTerminalSubstrate, sanitizer: DeterministicHeredocSanitizer, diagnosticsEngine: TerminalDiagnosticsEngine);
    /**
     * Pre-execution hook: Sanitize heredocs and evaluate safety.
     */
    preProcessCommand(command: string): {
        sanitization: HeredocSanitizationResult;
        safety: CommandSafetyClassification;
    };
    /**
     * Synthesize multi-line script heredoc command.
     */
    synthesizeScript(scriptContent: string, options?: ScriptHeredocOptions): ScriptHeredocResult;
    /**
     * Post-execution hook: Diagnose exit code and stderr.
     */
    postProcessExecution(exitCode: number, stdout: string, stderr: string, executionTimeMs?: number): TerminalExecutionDiagnostics;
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
    getRecentLogs(limit?: number): readonly import("../../../core/contracts/heredoc-terminal.contracts.js").HeredocSanitizationLogRecord[];
    getRecentDiagnostics(limit?: number): readonly TerminalExecutionDiagnostics[];
    getGroupedRecords(groupBy?: HeredocTerminalGroupBy, sortBy?: HeredocTerminalSortBy, direction?: HeredocTerminalSortDirection): readonly HeredocTerminalGroupedLane[];
    queryDsl(query: HeredocTerminalDslQueryFilter | string): readonly HeredocSanitizationRow[];
    bulkPurge(recordIds: readonly string[]): HeredocTerminalBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
    getConfig(): HeredocTerminalConfig;
    configure(patch: Partial<HeredocTerminalConfig>): void;
}
