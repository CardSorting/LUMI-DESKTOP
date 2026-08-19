import { BroccoliDeadlineSubstrate } from "../../sessions/extensions/deadline/broccoli-deadline-substrate.js";
export type DeadlineDashboardViewMode = "overview" | "leases" | "timeouts" | "estop" | "health" | "metrics";
/**
 * DeadlineDashboardModal.
 * Interactive Terminal TUI Modal Component for Unified Deadline & Emergency Stop Governance (ADR-101).
 *
 * Features:
 * - Executive KPI Ribbon
 * - Filter Presets (1: All, 2: Active Only, 3: Timed Out, 4: Short Deadlines)
 * - 6 View Modes (Overview, Leases, Timeouts, ESTOP, Health, Metrics)
 * - Actions: Toggle ESTOP, Abort Lease, Inspect Audit Logs, Filter Swapping
 */
export declare class DeadlineDashboardModal {
    private readonly substrate;
    private readonly onClose;
    private selectedIndex;
    private filterMode;
    private viewMode;
    private showHelp;
    constructor(substrate: BroccoliDeadlineSubstrate, onClose: () => void);
    render(maxWidth?: number): readonly string[];
    private renderOverviewView;
    private renderLeasesView;
    private renderTimeoutsView;
    private renderEstopView;
    private renderHealthView;
    private renderMetricsView;
    handleInput(key: string): void;
    private getFilteredLeases;
    private formatLine;
}
