/**
 * broccoli-turn-retry-substrate.ts
 *
 * In-memory zero-GC Broccolidb substrate leveraging the Hybrid BroccoliDB Kernel
 * for Turn Retry State Machines, recovery guard ledgers, and SLA health audits (Phase 131 / ADR-107).
 */
import { type IBroccoliTurnRetrySubstrate, type TurnRetryAttemptRecord, type TurnRetryBulkMutationResult, type TurnRetryDslQueryFilter, type TurnRetryGroupBy, type TurnRetryGroupedLane, type TurnRetryHealthAuditReport, type TurnRetryMetricsReport, type TurnRetrySortBy, type TurnRetrySortDirection, type TurnRetryStateDescriptor, type TurnRetryWorkspaceSnapshot } from "../../../core/contracts/turn-retry.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliTurnRetrySubstrate implements IBroccoliTurnRetrySubstrate {
    private readonly states;
    private readonly attempts;
    private readonly auditLogs;
    private activeStateId?;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private statesTable?;
    private attemptsTable?;
    private auditsTable?;
    constructor(dbKernel?: IBroccoliDatabaseKernel);
    private pushUndoRecord;
    undo(): boolean;
    redo(): boolean;
    recordState(state: TurnRetryStateDescriptor): void;
    getState(stateId: string): TurnRetryStateDescriptor | undefined;
    listStates(limit?: number): readonly TurnRetryStateDescriptor[];
    recordAttempt(attempt: TurnRetryAttemptRecord): void;
    listAttempts(stateId?: string, limit?: number): readonly TurnRetryAttemptRecord[];
    updateStateStatus(stateId: string, status: TurnRetryStateDescriptor["status"]): boolean;
    auditTurnRetryHealth(): TurnRetryHealthAuditReport;
    getTurnRetryMetrics(): TurnRetryMetricsReport;
    getGroupedStates(groupBy?: TurnRetryGroupBy, sortBy?: TurnRetrySortBy, direction?: TurnRetrySortDirection): readonly TurnRetryGroupedLane[];
    queryStatesDsl(query: TurnRetryDslQueryFilter | string): readonly TurnRetryStateDescriptor[];
    private parseDslQuery;
    bulkResetStates(stateIds: readonly string[]): TurnRetryBulkMutationResult;
    bulkClearGuards(stateIds: readonly string[]): TurnRetryBulkMutationResult;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(): TurnRetryWorkspaceSnapshot;
    importSnapshot(snapshot: TurnRetryWorkspaceSnapshot): void;
    recordAudit(stateId: string, action: string, operator: string, details: string): void;
    clear(): void;
}
