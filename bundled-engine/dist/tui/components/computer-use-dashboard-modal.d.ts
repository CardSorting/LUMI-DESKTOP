/**
 * computer-use-dashboard-modal.ts
 *
 * Interactive terminal TUI modal component for visualizing Virtual Display actions,
 * Set-of-Marks UI element trees, resolution metrics, and SLA health audits (Phase 88 / ADR-040).
 */
import { BroccoliDisplaySubstrate } from "../../sessions/extensions/computer-use/broccoli-display-substrate.js";
export type ComputerUseDashboardViewMode = "actions" | "elements" | "metrics" | "health" | "raw";
export declare class ComputerUseDashboardModal {
    private readonly substrate;
    private viewMode;
    private selectedIndex;
    private isVisible;
    constructor(substrate: BroccoliDisplaySubstrate);
    open(): void;
    close(): void;
    isOpen(): boolean;
    setViewMode(mode: ComputerUseDashboardViewMode): void;
    cycleViewMode(): ComputerUseDashboardViewMode;
    handleKey(key: string): {
        action: "render" | "close" | "none";
        viewMode: ComputerUseDashboardViewMode;
    };
    render(): string;
}
