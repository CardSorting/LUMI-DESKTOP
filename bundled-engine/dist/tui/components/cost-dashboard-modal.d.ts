import { BroccoliCostSubstrate } from "../../sessions/extensions/cost/broccoli-cost-substrate.js";
import { DeterministicCostGovernor } from "../../tooling/extensions/cost/deterministic-cost-governor.js";
export type CostDashboardViewMode = "overview" | "ledger" | "pricing" | "burnrate" | "health" | "metrics";
/**
 * CostDashboardModal.
 * Interactive Terminal TUI Modal Component for Deterministic Model Pricing, Token Accounting & Cost Governance (ADR-042).
 *
 * Features:
 * - Executive KPI Ribbon
 * - Filter Presets (1: All, 2: Cached, 3: Premium >$0.05, 4: Economy <$0.005)
 * - 6 View Modes (Overview, Ledger, Pricing, Burn Rate, Health, Metrics)
 * - Actions: Clear Turn Entry, View Pricing, Filter Cycling
 */
export declare class CostDashboardModal {
    private readonly substrate;
    private readonly governor;
    private readonly onClose;
    private selectedIndex;
    private filterMode;
    private viewMode;
    private showHelp;
    constructor(substrate: BroccoliCostSubstrate, governor?: DeterministicCostGovernor, onClose?: () => void);
    render(maxWidth?: number): readonly string[];
    private renderOverviewView;
    private renderLedgerView;
    private renderPricingView;
    private renderBurnRateView;
    private renderHealthView;
    private renderMetricsView;
    handleInput(key: string): void;
    private getFilteredEntries;
    private formatLine;
}
