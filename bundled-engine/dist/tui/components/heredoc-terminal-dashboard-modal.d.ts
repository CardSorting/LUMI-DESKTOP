/**
 * heredoc-terminal-dashboard-modal.ts
 *
 * Interactive terminal TUI modal component for inspecting shell heredoc sanitizations,
 * risk evaluations, actionable diagnostics, and health posture (Phase 110 / ADR-086 / Target #86).
 */
import { BroccoliHeredocTerminalSubstrate } from "../../sessions/extensions/heredoc_terminal/broccoli-heredoc-terminal-substrate.js";
import { DeterministicHeredocSanitizer } from "../../agents/extensions/heredoc_terminal/deterministic-heredoc-sanitizer.js";
export type HeredocTerminalDashboardViewMode = "overview" | "sanitizations" | "diagnostics" | "health" | "raw";
export declare class HeredocTerminalDashboardModal {
    private readonly substrate;
    private readonly sanitizer;
    private viewMode;
    private selectedIndex;
    private isVisible;
    constructor(substrate: BroccoliHeredocTerminalSubstrate, sanitizer?: DeterministicHeredocSanitizer);
    open(): void;
    close(): void;
    isOpen(): boolean;
    setViewMode(mode: HeredocTerminalDashboardViewMode): void;
    cycleViewMode(): HeredocTerminalDashboardViewMode;
    handleKey(key: string): {
        action: "render" | "close" | "none";
        viewMode: HeredocTerminalDashboardViewMode;
    };
    render(): string;
}
