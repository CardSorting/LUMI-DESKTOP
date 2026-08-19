/**
 * url-safety-dashboard-modal.ts
 *
 * Interactive terminal TUI modal component for inspecting SSRF firewall checks,
 * blocked metadata/private IP attempts, security config, and health posture (Phase 118 / ADR-094 / Target #87).
 */
import { BroccoliUrlSafetySubstrate } from "../../sessions/extensions/url_safety/broccoli-url-safety-substrate.js";
import { DeterministicUrlSafety } from "../../agents/extensions/url_safety/deterministic-url-safety.js";
export type UrlSafetyDashboardViewMode = "overview" | "checks" | "config" | "health" | "raw";
export declare class UrlSafetyDashboardModal {
    private readonly substrate;
    private readonly urlSafety;
    private viewMode;
    private selectedIndex;
    private isVisible;
    constructor(substrate: BroccoliUrlSafetySubstrate, urlSafety?: DeterministicUrlSafety);
    open(): void;
    close(): void;
    isOpen(): boolean;
    setViewMode(mode: UrlSafetyDashboardViewMode): void;
    cycleViewMode(): UrlSafetyDashboardViewMode;
    handleKey(key: string): {
        action: "render" | "close" | "none";
        viewMode: UrlSafetyDashboardViewMode;
    };
    render(): string;
    private renderNavHeader;
    private renderOverview;
    private renderChecks;
    private renderConfig;
    private renderHealth;
    private renderRaw;
    private renderFooter;
}
