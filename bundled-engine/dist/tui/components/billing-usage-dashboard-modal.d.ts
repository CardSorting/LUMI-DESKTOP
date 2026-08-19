/**
 * billing-usage-dashboard-modal.ts
 *
 * Interactive terminal TUI modal component for browsing billing accounts,
 * dual-tier credit meters, transaction ledgers, and SLA health audits (Phase 132 / ADR-108 / Target #65).
 */
import { BroccoliBillingUsageSubstrate } from "../../sessions/extensions/billing_usage/broccoli-billing-usage-substrate.js";
import { DeterministicBillingUsageEngine } from "../../agents/extensions/billing_usage/deterministic-billing-usage-engine.js";
export type BillingUsageDashboardViewMode = "overview" | "transactions" | "bars" | "health" | "raw";
export declare class BillingUsageDashboardModal {
    private readonly substrate;
    private readonly engine;
    private viewMode;
    private selectedIndex;
    private isVisible;
    constructor(substrate: BroccoliBillingUsageSubstrate, engine?: DeterministicBillingUsageEngine);
    open(): void;
    close(): void;
    isOpen(): boolean;
    setViewMode(mode: BillingUsageDashboardViewMode): void;
    cycleViewMode(): BillingUsageDashboardViewMode;
    handleKey(key: string): {
        action: "render" | "close" | "none";
        viewMode: BillingUsageDashboardViewMode;
    };
    render(): string;
}
