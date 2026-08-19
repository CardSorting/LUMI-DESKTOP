/**
 * background-review-dashboard-modal.ts
 *
 * Interactive terminal TUI modal component for browsing background turn reviews,
 * extracted candidate knowledge (facts/skills), session insights, and SLA health (Phase 96 / ADR-048 / Target #67).
 */
import { BroccoliReviewSubstrate } from "../../sessions/extensions/review/broccoli-review-substrate.js";
import { DeterministicReviewEvaluator } from "../../tooling/extensions/review/deterministic-review-evaluator.js";
export type BackgroundReviewDashboardViewMode = "overview" | "reviews" | "facts_skills" | "health" | "raw";
export declare class BackgroundReviewDashboardModal {
    private readonly substrate;
    private readonly evaluator;
    private viewMode;
    private selectedIndex;
    private isVisible;
    constructor(substrate: BroccoliReviewSubstrate, evaluator?: DeterministicReviewEvaluator);
    open(): void;
    close(): void;
    isOpen(): boolean;
    setViewMode(mode: BackgroundReviewDashboardViewMode): void;
    cycleViewMode(): BackgroundReviewDashboardViewMode;
    handleKey(key: string): {
        action: "render" | "close" | "none";
        viewMode: BackgroundReviewDashboardViewMode;
    };
    render(): string;
}
