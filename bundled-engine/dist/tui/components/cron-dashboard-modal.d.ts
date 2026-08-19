/**
 * cron-dashboard-modal.ts
 *
 * Interactive TUI Cron & Automation Dashboard Modal with Keyboard Navigation,
 * Above-the-Fold Executive KPI Ribbon, Quick Filter Pills,
 * ASCII Schedule Timeline Visualizer, Desktop Notification Trigger,
 * Blueprint Inspector, and Responsive Multi-View Support (ADR-016).
 */
import type { Component, Focusable } from "../tui.js";
import type { MonolithCronScheduler } from "../../agents/extensions/cron/monolith-cron-scheduler.js";
export declare class CronDashboardModal implements Component, Focusable {
    focused: boolean;
    private readonly container;
    private readonly vstack;
    private readonly scheduler;
    private readonly blueprintCatalog;
    private readonly onClose;
    private selectedJobIndex;
    private viewMode;
    private filterPreset;
    private isShowingHelp;
    private isInspecting;
    private inspectedJob?;
    private statusMessage;
    constructor(scheduler: MonolithCronScheduler, onClose: () => void);
    invalidate(): void;
    private rebuildView;
    private renderJobsView;
    private renderHistoryView;
    private renderTimelineView;
    private renderBlueprintsView;
    private renderHealthView;
    private renderMetricsView;
    private renderHelpView;
    private renderInspectorView;
    handleInput(key: string): void;
    render(width: number): string[];
}
