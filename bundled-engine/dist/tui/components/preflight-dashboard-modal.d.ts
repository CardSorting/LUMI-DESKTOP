/**
 * preflight-dashboard-modal.ts
 *
 * Interactive terminal TUI modal component for reviewing pre-exec command security scans,
 * threat findings, security policies, and circuit breaker status (Phase 113 / ADR-089 / Target #79).
 */
import { BroccoliPreflightSubstrate } from "../../sessions/extensions/preflight_scanner/broccoli-preflight-substrate.js";
import { DeterministicPreflightScanner } from "../../agents/extensions/preflight_scanner/deterministic-preflight-scanner.js";
export type PreflightDashboardViewMode = "overview" | "scans" | "policy" | "health" | "raw";
export declare class PreflightDashboardModal {
    private readonly substrate;
    private readonly scanner;
    private viewMode;
    private selectedIndex;
    private isVisible;
    constructor(substrate: BroccoliPreflightSubstrate, scanner?: DeterministicPreflightScanner);
    open(): void;
    close(): void;
    isOpen(): boolean;
    setViewMode(mode: PreflightDashboardViewMode): void;
    cycleViewMode(): PreflightDashboardViewMode;
    handleKey(key: string): {
        action: "render" | "close" | "none";
        viewMode: PreflightDashboardViewMode;
    };
    render(): string;
}
