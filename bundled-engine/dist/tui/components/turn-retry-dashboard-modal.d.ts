/**
 * turn-retry-dashboard-modal.ts
 *
 * Interactive terminal TUI modal component for visualizing Turn Retry State Machines,
 * one-shot recovery guards, adaptive restart signals, and SLA health audits (Phase 131 / ADR-107).
 */
import { BroccoliTurnRetrySubstrate } from "../../sessions/extensions/turn_retry/broccoli-turn-retry-substrate.js";
export type TurnRetryDashboardViewMode = "states" | "guards" | "metrics" | "health" | "raw";
export declare class TurnRetryDashboardModal {
    private readonly substrate;
    private viewMode;
    private selectedIndex;
    private isVisible;
    constructor(substrate: BroccoliTurnRetrySubstrate);
    open(): void;
    close(): void;
    isOpen(): boolean;
    setViewMode(mode: TurnRetryDashboardViewMode): void;
    cycleViewMode(): TurnRetryDashboardViewMode;
    handleKey(key: string): {
        action: "render" | "close" | "none";
        viewMode: TurnRetryDashboardViewMode;
    };
    render(): string;
}
