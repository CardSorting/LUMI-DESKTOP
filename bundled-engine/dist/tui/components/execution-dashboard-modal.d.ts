/**
 * execution-dashboard-modal.ts
 *
 * Interactive terminal TUI modal component for visualizing Sandboxed Code Executions,
 * programmatic tool call traces, security policies, and SLA health audits (Phase 82 / ADR-034).
 */
import { BroccoliExecutionSubstrate } from "../../sessions/extensions/execution/broccoli-execution-substrate.js";
export type ExecutionDashboardViewMode = "executions" | "toolCalls" | "metrics" | "health" | "raw";
export declare class ExecutionDashboardModal {
    private readonly substrate;
    private viewMode;
    private selectedIndex;
    private isVisible;
    constructor(substrate: BroccoliExecutionSubstrate);
    open(): void;
    close(): void;
    isOpen(): boolean;
    setViewMode(mode: ExecutionDashboardViewMode): void;
    cycleViewMode(): ExecutionDashboardViewMode;
    handleKey(key: string): {
        action: "render" | "close" | "none";
        viewMode: ExecutionDashboardViewMode;
    };
    render(): string;
}
