/**
 * clarify-dashboard-modal.ts
 *
 * Interactive terminal TUI modal component for visualizing the Clarification Subsystem,
 * pending inquiries, decision trees, resolution metrics, and SLA health audits (Phase 85 / ADR-037).
 */
import { BroccoliClarifySubstrate } from "../../sessions/extensions/clarify/broccoli-clarify-substrate.js";
export type ClarifyDashboardViewMode = "inquiries" | "trees" | "metrics" | "health" | "raw";
export declare class ClarifyDashboardModal {
    private readonly substrate;
    private viewMode;
    private selectedIndex;
    private isVisible;
    constructor(substrate: BroccoliClarifySubstrate);
    open(): void;
    close(): void;
    isOpen(): boolean;
    setViewMode(mode: ClarifyDashboardViewMode): void;
    cycleViewMode(): ClarifyDashboardViewMode;
    handleKey(key: string): {
        action: "render" | "close" | "none";
        viewMode: ClarifyDashboardViewMode;
    };
    render(): string;
}
