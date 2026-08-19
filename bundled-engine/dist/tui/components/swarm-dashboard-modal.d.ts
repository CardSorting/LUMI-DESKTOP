import { MonolithSwarmDelegator } from "../../agents/extensions/delegation/monolith-swarm-delegator.js";
export type SwarmDashboardViewMode = "tasks" | "dag" | "outcomes" | "worktrees" | "health" | "metrics";
/**
 * SwarmDashboardModal.
 * Interactive Terminal TUI Modal Component for Multi-Agent Swarm Delegation (ADR-015).
 *
 * Features:
 * - Executive KPI Ribbon
 * - Filter Presets (1: All, 2: Running, 3: Completed, 4: Failed)
 * - 6 View Modes (Tasks, DAG Hierarchy, Outcomes, Worktrees, Health SLA, Metrics)
 * - Actions: Abort, Merge Worktree, Test Notification
 */
export declare class SwarmDashboardModal {
    private readonly delegator;
    private readonly onClose;
    private selectedIndex;
    private statusFilter?;
    private viewMode;
    private showHelp;
    constructor(delegator: MonolithSwarmDelegator, onClose: () => void);
    render(maxWidth?: number): readonly string[];
    private renderTasksView;
    private renderDagView;
    private renderOutcomesView;
    private renderWorktreesView;
    private renderHealthView;
    private renderMetricsView;
    handleInput(key: string): void;
    private getFilteredTasks;
    private formatLine;
}
