/**
 * goal-dashboard-modal.ts
 *
 * Interactive TUI Goal Dashboard Modal with Keyboard Navigation,
 * Above-the-Fold Executive KPI Ribbon, Quick Filter Pills,
 * Milestone DAG Dependency Tree Visualizer, Desktop Notification Trigger,
 * Quality Gate Inspector, and Responsive Multi-View Support (ADR-117).
 */
import type { Component, Focusable } from "../tui.js";
import type { GoalSupervisor } from "../../agents/extensions/goals/goal-supervisor.js";
export declare class GoalDashboardModal implements Component, Focusable {
    focused: boolean;
    private readonly container;
    private readonly vstack;
    private readonly supervisor;
    private readonly sessionId;
    private readonly onClose;
    private selectedMilestoneIndex;
    private viewMode;
    private filterPreset;
    private isShowingHelp;
    private isInspecting;
    private inspectedMilestone?;
    private statusMessage;
    constructor(supervisor: GoalSupervisor, sessionId: string | undefined, onClose: () => void);
    invalidate(): void;
    private rebuildView;
    private getVisibleMilestones;
    handleInput(data: string): void;
    render(width: number): string[];
}
