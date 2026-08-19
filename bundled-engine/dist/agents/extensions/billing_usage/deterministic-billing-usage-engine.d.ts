/**
 * deterministic-billing-usage-engine.ts
 *
 * Pure TypeScript USD Precision Math, Renewal Date Formatter, Dual Usage Bar Calculator
 * & Account Status Classifier (Phase 132 / ADR-108 / Target #65).
 */
import type { BillingAccountInfo, BillingUsageConfig, UsageModelDescriptor } from "../../../core/contracts/billing-usage.contracts.js";
export declare class DeterministicBillingUsageEngine {
    /**
     * Formats a finite number as USD string "$X.YY".
     */
    formatUsd(value: number | undefined | null, symbol?: string): string;
    /**
     * Formats an ISO timestamp or date into a human readable string, e.g. "Jul 24, 2026".
     */
    formatRenews(isoString?: string): string | undefined;
    /**
     * Builds the dual usage model (plan bar + topup bar) from account info and config.
     */
    buildUsageModel(accountInfo: BillingAccountInfo, config: BillingUsageConfig): UsageModelDescriptor;
    /**
     * Renders an ASCII usage bar representation for CLI/TUI surfaces.
     */
    renderAsciiBar(fraction: number, width?: number, fillGlyph?: string, emptyGlyph?: string): string;
    /**
     * Calculates a two-tier priority debit across plan allowance first, then top-up balance.
     */
    calculateDebit(accountInfo: BillingAccountInfo, amountUsd: number): {
        success: boolean;
        planDebitedUsd: number;
        topupDebitedUsd: number;
        newPlanRemainingUsd: number;
        newTopupRemainingUsd: number;
        error?: string;
    };
    /**
     * Calculates balance after applying a top-up credit.
     */
    calculateTopup(accountInfo: BillingAccountInfo, creditUsd: number): {
        newTopupRemainingUsd: number;
    };
    /**
     * Calculates balance after refreshing monthly plan allowance.
     */
    calculatePlanRefresh(accountInfo: BillingAccountInfo, newAllowanceUsd?: number): {
        newPlanRemainingUsd: number;
        newPlanAllowanceUsd: number;
    };
}
