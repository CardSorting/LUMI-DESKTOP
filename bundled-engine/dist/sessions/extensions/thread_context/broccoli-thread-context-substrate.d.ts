/**
 * broccoli-thread-context-substrate.ts
 *
 * In-memory zero-GC Broccolidb repository storing active execution contexts, audit trails,
 * fail-closed security blocks, and dispatch telemetry (Phase 133 / ADR-109 / Target #66).
 */
import type { AsyncTurnContextDescriptor, ContextPropagationConfig, ExecutionDispatchEvent, IBroccoliThreadContextSubstrate, ThreadContextBulkMutationResult, ThreadContextDslQueryFilter, ThreadContextGroupBy, ThreadContextGroupedLane, ThreadContextHealthAuditReport, ThreadContextMetricsReport, ThreadContextSortBy, ThreadContextSortDirection, ThreadContextWorkspaceSnapshot } from "../../../core/contracts/thread-context.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliThreadContextSubstrate implements IBroccoliThreadContextSubstrate {
    private config;
    private readonly contexts;
    private readonly dispatches;
    private readonly auditLogs;
    private metrics;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private contextsTable?;
    private dispatchesTable?;
    private auditsTable?;
    constructor(dbKernel?: IBroccoliDatabaseKernel);
    private pushUndoRecord;
    undo(): boolean;
    redo(): boolean;
    getConfig(): ContextPropagationConfig;
    setConfig(config: Partial<ContextPropagationConfig>): void;
    registerContext(descriptor: AsyncTurnContextDescriptor): void;
    getContext(contextId: string): AsyncTurnContextDescriptor | undefined;
    removeContext(contextId: string): boolean;
    listContexts(): readonly AsyncTurnContextDescriptor[];
    getAllContexts(): AsyncTurnContextDescriptor[];
    recordDispatch(event: ExecutionDispatchEvent): void;
    recordAudit(event: ExecutionDispatchEvent): void;
    listDispatches(contextId?: string): readonly ExecutionDispatchEvent[];
    recordWrappedExecution(): void;
    recordFailClosedBlock(contextId: string, command: string, reason: string): void;
    auditHealth(): ThreadContextHealthAuditReport;
    getMetrics(): ThreadContextMetricsReport;
    getGroupedContexts(groupBy?: ThreadContextGroupBy, sortBy?: ThreadContextSortBy, direction?: ThreadContextSortDirection): readonly ThreadContextGroupedLane[];
    queryContextsDsl(query: ThreadContextDslQueryFilter | string): readonly AsyncTurnContextDescriptor[];
    private parseDslQuery;
    bulkPurgeContexts(contextIds: readonly string[]): ThreadContextBulkMutationResult;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(): ThreadContextWorkspaceSnapshot;
    importSnapshot(snapshot: ThreadContextWorkspaceSnapshot): void;
    private recordAuditRow;
    clear(): void;
}
