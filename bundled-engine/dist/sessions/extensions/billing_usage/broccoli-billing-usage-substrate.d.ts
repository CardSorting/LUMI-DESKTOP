/**
 * broccoli-billing-usage-substrate.ts
 *
 * In-memory zero-GC Broccolidb repository storing account billing information, top-up balances,
 * debit/credit transaction ledgers, and multi-format telemetry (Phase 132 / ADR-108 / Target #65).
 */
import type { BillingAccountInfo, BillingTransaction, BillingUsageBulkMutationResult, BillingUsageConfig, BillingUsageDslQueryFilter, BillingUsageGroupBy, BillingUsageGroupedLane, BillingUsageHealthAuditReport, BillingUsageMetricsReport, BillingUsageSortBy, BillingUsageSortDirection, BillingUsageWorkspaceSnapshot, IBroccoliBillingUsageSubstrate, UsageModelDescriptor } from "../../../core/contracts/billing-usage.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliBillingUsageSubstrate implements IBroccoliBillingUsageSubstrate {
    private config;
    private accountInfo;
    private transactions;
    private readonly auditLogs;
    private readonly engine;
    private metrics;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private accountsTable?;
    private transactionsTable?;
    private barsTable?;
    private auditsTable?;
    constructor(dbKernel?: IBroccoliDatabaseKernel);
    private pushUndoRecord;
    undo(): boolean;
    redo(): boolean;
    getConfig(): BillingUsageConfig;
    setConfig(config: Partial<BillingUsageConfig>): void;
    getAccount(accountId?: string): BillingAccountInfo;
    getAccountInfo(): BillingAccountInfo;
    setAccount(account: BillingAccountInfo): void;
    setAccountInfo(info: Partial<BillingAccountInfo>): void;
    addTopup(amountUsd: number, reason?: string): BillingTransaction;
    debitUsage(amountUsd: number, reason?: string): BillingTransaction;
    refreshPlan(allowanceUsd?: number, periodEndIso?: string): BillingTransaction;
    recordTransaction(tx: BillingTransaction): void;
    listTransactions(limit?: number): readonly BillingTransaction[];
    getTransactions(limit?: number): readonly BillingTransaction[];
    getUsageDescriptor(accountId?: string): UsageModelDescriptor;
    auditHealth(accountId?: string): BillingUsageHealthAuditReport;
    getMetrics(): BillingUsageMetricsReport;
    getGroupedTransactions(groupBy?: BillingUsageGroupBy, sortBy?: BillingUsageSortBy, direction?: BillingUsageSortDirection): readonly BillingUsageGroupedLane[];
    queryTransactionsDsl(query: BillingUsageDslQueryFilter | string): readonly BillingTransaction[];
    private parseDslQuery;
    bulkPurgeTransactions(txIds: readonly string[]): BillingUsageBulkMutationResult;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(): BillingUsageWorkspaceSnapshot;
    importSnapshot(snapshot: BillingUsageWorkspaceSnapshot): void;
    recordAudit(accountId: string, action: string, operator: string, details: string): void;
    clear(): void;
}
