/**
 * batch-dashboard-modal.ts
 *
 * Interactive terminal TUI modal component for visualizing the SWE Benchmark & Batch Evaluation Subsystem,
 * benchmark runs, task queues, pass rates, and SLA health audits (Phase 84 / ADR-036).
 */
import { BroccoliBatchSubstrate } from "../../sessions/extensions/batch/broccoli-batch-substrate.js";
export type BatchDashboardViewMode = "tasks" | "runs" | "metrics" | "health" | "raw";
export declare class BatchDashboardModal {
    private readonly substrate;
    private viewMode;
    private selectedIndex;
    private isVisible;
    constructor(substrate: BroccoliBatchSubstrate);
    open(): void;
    close(): void;
    isOpen(): boolean;
    setViewMode(mode: BatchDashboardViewMode): void;
    cycleViewMode(): BatchDashboardViewMode;
    handleKey(key: string): {
        action: "render" | "close" | "none";
        viewMode: BatchDashboardViewMode;
    };
    render(): string;
}
