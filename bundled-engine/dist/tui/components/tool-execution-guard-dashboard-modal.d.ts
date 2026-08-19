/**
 * tool-execution-guard-dashboard-modal.ts
 *
 * Interactive terminal TUI modal component for inspecting batch execution segments,
 * parallelism plans, loop guardrail violations, and runtime health matrix (Phase 94 / ADR-046 / Phase 130 / ADR-106 / Target #85).
 */
import { BroccoliExecutionGuardSubstrate } from "../../sessions/extensions/execution_guard/broccoli-execution-guard-substrate.js";
import { DeterministicToolSegmenter } from "../../tooling/extensions/execution_guard/deterministic-tool-segmenter.js";
export type ToolExecutionGuardDashboardViewMode = "overview" | "plans" | "violations" | "health" | "raw";
export declare class ToolExecutionGuardDashboardModal {
    private readonly substrate;
    private readonly segmenter;
    private viewMode;
    private selectedIndex;
    private isVisible;
    constructor(substrate: BroccoliExecutionGuardSubstrate, segmenter?: DeterministicToolSegmenter);
    open(): void;
    close(): void;
    isOpen(): boolean;
    setViewMode(mode: ToolExecutionGuardDashboardViewMode): void;
    cycleViewMode(): ToolExecutionGuardDashboardViewMode;
    handleKey(key: string): {
        action: "render" | "close" | "none";
        viewMode: ToolExecutionGuardDashboardViewMode;
    };
    render(): string;
    private renderOverview;
    private renderPlans;
    private renderViolations;
    private renderHealth;
    private renderRaw;
}
