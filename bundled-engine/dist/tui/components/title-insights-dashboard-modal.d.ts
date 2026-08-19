/**
 * title-insights-dashboard-modal.ts
 *
 * Interactive terminal TUI modal component for browsing session titles,
 * cognitive metrics, 7x24 activity heatmaps, and SLA health audits (Target #42 / Phase 109 / ADR-085).
 */
import { BroccoliTitleInsightsSubstrate } from "../../sessions/extensions/title_insights/broccoli-title-insights-substrate.js";
import { DeterministicTitleGenerator } from "../../agents/extensions/title_insights/deterministic-title-generator.js";
export type TitleInsightsDashboardViewMode = "titles" | "overview" | "activity" | "health" | "raw";
export declare class TitleInsightsDashboardModal {
    private readonly substrate;
    private readonly titleGenerator;
    private viewMode;
    private selectedIndex;
    private isVisible;
    constructor(substrate: BroccoliTitleInsightsSubstrate, titleGenerator?: DeterministicTitleGenerator);
    open(): void;
    close(): void;
    isOpen(): boolean;
    setViewMode(mode: TitleInsightsDashboardViewMode): void;
    cycleViewMode(): TitleInsightsDashboardViewMode;
    handleKey(key: string): {
        action: "render" | "close" | "none";
        viewMode: TitleInsightsDashboardViewMode;
    };
    render(): string;
}
