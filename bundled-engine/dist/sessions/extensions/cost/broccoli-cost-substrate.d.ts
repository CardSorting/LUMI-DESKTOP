/**
 * broccoli-cost-substrate.ts
 *
 * In-memory zero-GC Broccolidb repository for model pricing catalogs, per-turn usage ledgers,
 * and session budget metrics (Phase 90 / ADR-042).
 */
import type { BudgetCapConfig, CostAuditRow, CostBulkMutationResult, CostDslQueryFilter, CostGroupBy, CostGroupedLane, CostHealthAuditReport, CostMetricsReport, CostSortBy, CostSortDirection, CostGovernanceWorkspaceSnapshot, IBroccoliCostSubstrate, TokenUsageLedgerEntry } from "../../../core/contracts/cost-governance.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliCostSubstrate implements IBroccoliCostSubstrate {
    private ledger;
    private readonly auditLogs;
    private totalTokens;
    private totalPromptTokens;
    private totalCompletionTokens;
    private totalCachedPromptTokens;
    private totalCostMicroCents;
    private hardCapBreached;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private ledgersTable?;
    private tiersTable?;
    private budgetsTable?;
    private auditsTable?;
    constructor(dbKernel?: IBroccoliDatabaseKernel);
    private initBroccoliDbTables;
    recordTurnUsage(entry: TokenUsageLedgerEntry): void;
    setHardCapBreached(breached: boolean): void;
    getTotalMicroCents(): number;
    listLedger(limit?: number): readonly TokenUsageLedgerEntry[];
    recordAudit(action: string, operator: string, reason: string, amountUsd?: number): void;
    getAuditLogs(limit?: number): readonly CostAuditRow[];
    auditCostHealth(budgetCap?: BudgetCapConfig): CostHealthAuditReport;
    getCostMetrics(): CostMetricsReport;
    getGroupedCosts(groupBy?: CostGroupBy, sortBy?: CostSortBy, direction?: CostSortDirection): readonly CostGroupedLane[];
    parseDslQuery(rawQuery: string): CostDslQueryFilter;
    queryCostsDsl(query: CostDslQueryFilter | string): readonly TokenUsageLedgerEntry[];
    bulkClearLedger(turnIndices: readonly number[]): CostBulkMutationResult;
    private recordUndo;
    undo(): boolean;
    redo(): boolean;
    exportSnapshot(): CostGovernanceWorkspaceSnapshot;
    importSnapshot(snapshot: CostGovernanceWorkspaceSnapshot): void;
    clear(): void;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportInteractiveHtmlView(): string;
}
