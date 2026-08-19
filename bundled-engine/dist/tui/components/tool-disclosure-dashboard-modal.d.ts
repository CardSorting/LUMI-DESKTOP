/**
 * tool-disclosure-dashboard-modal.ts
 *
 * Interactive terminal TUI modal component for inspecting registered tool schemas,
 * dynamic disclosure tiers, search catalog, and health posture (Phase 91 / ADR-043 / Target #83).
 */
import { BroccoliDisclosureSubstrate } from "../../sessions/extensions/disclosure/broccoli-disclosure-substrate.js";
import { DeterministicToolDiscloser } from "../../tooling/extensions/disclosure/deterministic-tool-discloser.js";
export type ToolDisclosureDashboardViewMode = "overview" | "tools" | "config" | "health" | "raw";
export declare class ToolDisclosureDashboardModal {
    private readonly substrate;
    private readonly discloser;
    private viewMode;
    private selectedIndex;
    private isVisible;
    constructor(substrate: BroccoliDisclosureSubstrate, discloser?: DeterministicToolDiscloser);
    open(): void;
    close(): void;
    isOpen(): boolean;
    setViewMode(mode: ToolDisclosureDashboardViewMode): void;
    cycleViewMode(): ToolDisclosureDashboardViewMode;
    handleKey(key: string): {
        action: "render" | "close" | "none";
        viewMode: ToolDisclosureDashboardViewMode;
    };
    render(): string;
}
