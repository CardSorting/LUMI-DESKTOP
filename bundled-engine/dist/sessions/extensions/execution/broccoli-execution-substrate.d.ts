/**
 * broccoli-execution-substrate.ts
 *
 * In-memory zero-GC Broccolidb substrate leveraging the Hybrid BroccoliDB Kernel
 * for Sandboxed Code Executions, programmatic tool call ledgers, and SLA health audits (Phase 82 / ADR-034).
 */
import type { ExecutionBulkMutationResult, ExecutionDslQueryFilter, ExecutionGroupBy, ExecutionGroupedLane, ExecutionHealthAuditReport, ExecutionMetricsReport, ExecutionRecord, ExecutionSortBy, ExecutionSortDirection, ExecutionWorkspaceSnapshot, IBroccoliExecutionSubstrate, ProgrammaticToolCall } from "../../../core/contracts/execution.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliExecutionSubstrate implements IBroccoliExecutionSubstrate {
    private readonly records;
    private readonly toolCalls;
    private readonly auditLogs;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private recordsTable?;
    private toolCallsTable?;
    private auditsTable?;
    constructor(dbKernel?: IBroccoliDatabaseKernel);
    private pushUndoRecord;
    undo(): boolean;
    redo(): boolean;
    recordExecution(record: ExecutionRecord): void;
    getExecution(executionId: string): ExecutionRecord | undefined;
    listExecutions(limit?: number): readonly ExecutionRecord[];
    recordToolCall(executionId: string, call: ProgrammaticToolCall): void;
    listToolCalls(executionId?: string, limit?: number): readonly ProgrammaticToolCall[];
    auditExecutionHealth(): ExecutionHealthAuditReport;
    getExecutionMetrics(): ExecutionMetricsReport;
    getGroupedExecutions(groupBy?: ExecutionGroupBy, sortBy?: ExecutionSortBy, direction?: ExecutionSortDirection): readonly ExecutionGroupedLane[];
    queryExecutionsDsl(query: ExecutionDslQueryFilter | string): readonly ExecutionRecord[];
    private parseDslQuery;
    bulkPurgeRecords(executionIds: readonly string[]): ExecutionBulkMutationResult;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(): ExecutionWorkspaceSnapshot;
    importSnapshot(snapshot: ExecutionWorkspaceSnapshot): void;
    recordAudit(executionId: string, action: string, operator: string, details: string): void;
    clear(): void;
}
