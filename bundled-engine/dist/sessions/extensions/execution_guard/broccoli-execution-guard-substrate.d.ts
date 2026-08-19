/**
 * broccoli-execution-guard-substrate.ts
 *
 * In-memory zero-GC Broccolidb substrate for tool execution batch segments,
 * loop guardrail records, and SLA health auditing (Phase 94 / ADR-046 / Target #85).
 */
import type { IBroccoliExecutionGuardSubstrate, ToolExecutionBatchSegment, ToolExecutionGuardBulkMutationResult, ToolExecutionGuardConfig, ToolExecutionGuardDslQueryFilter, ToolExecutionGuardGroupBy, ToolExecutionGuardGroupedLane, ToolExecutionGuardHealthAuditReport, ToolExecutionGuardMetrics, ToolExecutionGuardMetricsReport, ToolExecutionGuardSortBy, ToolExecutionGuardSortDirection, ToolExecutionSegmentRow, ToolExecutionWorkspaceSnapshot, ToolLoopViolationRecord, ToolLoopViolationRow } from "../../../core/contracts/tool-execution-segment.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliExecutionGuardSubstrate implements IBroccoliExecutionGuardSubstrate {
    private config;
    private readonly violations;
    private readonly violationRecords;
    private latestSegments;
    private totalPlansPlanned;
    private totalSegmentsExecuted;
    private totalViolationsDetected;
    private parallelBatchesCreated;
    private sequentialBarriersEnforced;
    private blockedInvocations;
    private abortedTurns;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private violationsTable?;
    private segmentsTable?;
    private auditsTable?;
    constructor(dbKernel?: IBroccoliDatabaseKernel);
    setConfig(config: Partial<ToolExecutionGuardConfig>): void;
    getConfig(): ToolExecutionGuardConfig;
    private pushUndoRecord;
    undo(): boolean;
    redo(): boolean;
    getUndoStackDepth(): number;
    getRedoStackDepth(): number;
    recordViolation(record: ToolLoopViolationRecord): void;
    getViolations(): readonly ToolLoopViolationRecord[];
    getViolationRows(): readonly ToolLoopViolationRow[];
    getViolation(id: string): ToolLoopViolationRow | undefined;
    removeViolation(id: string): boolean;
    setLatestSegments(segments: readonly ToolExecutionBatchSegment[]): void;
    getLatestSegments(): readonly ToolExecutionBatchSegment[];
    getPlans(): readonly ToolExecutionBatchSegment[];
    getPlanById(planId: string): ToolExecutionBatchSegment | ToolExecutionSegmentRow | undefined;
    getGroupedPlans(groupBy?: ToolExecutionGuardGroupBy | string, sortBy?: ToolExecutionGuardSortBy | string, direction?: ToolExecutionGuardSortDirection): readonly ToolExecutionGuardGroupedLane[];
    queryPlansDsl(filter: ToolExecutionGuardDslQueryFilter | string): readonly ToolExecutionBatchSegment[];
    bulkPurgePlans(options?: {
        olderThanMs?: number;
    } | readonly string[]): ToolExecutionGuardBulkMutationResult;
    auditHealth(): ToolExecutionGuardHealthAuditReport;
    getMetrics(): ToolExecutionGuardMetrics;
    getMetricsReport(): ToolExecutionGuardMetricsReport;
    getGroupedViolations(groupBy?: ToolExecutionGuardGroupBy, sortBy?: ToolExecutionGuardSortBy, direction?: ToolExecutionGuardSortDirection): readonly ToolExecutionGuardGroupedLane[];
    queryViolationsDsl(query: ToolExecutionGuardDslQueryFilter | string): readonly ToolLoopViolationRow[];
    private parseDslQuery;
    bulkPurgeViolations(target?: readonly string[] | {
        olderThanMs?: number;
    }): ToolExecutionGuardBulkMutationResult;
    exportPlansMarkdown(): string;
    exportPlansHtml(): string;
    exportPlansCsv(): string;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(): ToolExecutionWorkspaceSnapshot;
    importSnapshot(snapshot: ToolExecutionWorkspaceSnapshot): void;
    clear(): void;
}
export { BroccoliExecutionGuardSubstrate as BroccoliToolExecutionGuardSubstrate };
