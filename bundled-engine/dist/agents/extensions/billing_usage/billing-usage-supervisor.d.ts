/**
 * billing-usage-supervisor.ts
 *
 * Master supervisor coordinating dollar-denominated billing state, top-up rollover,
 * debit prioritization, status classification, and dual-bar rendering (Phase 132 / ADR-108 / Target #65).
 */
import type { BroccoliBillingUsageSubstrate } from "../../../sessions/extensions/billing_usage/broccoli-billing-usage-substrate.js";
import type { DeterministicBillingUsageEngine } from "./deterministic-billing-usage-engine.js";
import type { BillingAccountInfo, BillingTransaction, BillingUsageConfig, BillingUsageMetricsReport, UsageModelDescriptor } from "../../../core/contracts/billing-usage.contracts.js";
export declare class BillingUsageSupervisor {
    private readonly substrate;
    private readonly engine;
    constructor(substrate: BroccoliBillingUsageSubstrate, engine: DeterministicBillingUsageEngine);
    configure(config: Partial<BillingUsageConfig>): void;
    getConfig(): BillingUsageConfig;
    updateAccountInfo(info: Partial<BillingAccountInfo>): void;
    getAccountInfo(): BillingAccountInfo;
    getUsageModel(): UsageModelDescriptor;
    debitUsage(amountUsd: number, reason?: string): {
        transaction: BillingTransaction;
        model: UsageModelDescriptor;
    };
    addTopup(amountUsd: number, reason?: string): {
        transaction: BillingTransaction;
        model: UsageModelDescriptor;
    };
    getTransactions(): readonly BillingTransaction[];
    getMetrics(): BillingUsageMetricsReport;
    /**
     * Generates a compact human-readable ASCII summary for CLI / TUI surfaces.
     */
    formatStatusSummary(): string;
    auditHealth(accountId?: string): import("../../../core/contracts/billing-usage.contracts.js").BillingUsageHealthAuditReport;
    getGroupedTransactions(groupBy?: any, sortBy?: any, direction?: any): readonly import("../../../core/contracts/billing-usage.contracts.js").BillingUsageGroupedLane[];
    queryDsl(query: any): readonly BillingTransaction[];
    bulkPurge(txIds: readonly string[]): import("../../../core/contracts/billing-usage.contracts.js").BillingUsageBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
    getSubstrate(): BroccoliBillingUsageSubstrate;
}
