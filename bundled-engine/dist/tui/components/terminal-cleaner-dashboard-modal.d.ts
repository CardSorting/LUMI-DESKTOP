/**
 * terminal-cleaner-dashboard-modal.ts
 *
 * Interactive terminal TUI modal component for browsing terminal output cleaning events,
 * ANSI stripping metrics, binary file guards, and health telemetry (Phase 136 / ADR-112 / Target #76).
 */
import { BroccoliTerminalCleanerSubstrate } from "../../sessions/extensions/terminal_cleaner/broccoli-terminal-cleaner-substrate.js";
import { DeterministicTerminalCleanerEngine } from "../../agents/extensions/terminal_cleaner/deterministic-terminal-cleaner-engine.js";
export type TerminalCleanerDashboardViewMode = "overview" | "events" | "config" | "health" | "raw";
export declare class TerminalCleanerDashboardModal {
    private readonly substrate;
    private readonly engine;
    private viewMode;
    private selectedIndex;
    private isVisible;
    constructor(substrate: BroccoliTerminalCleanerSubstrate, engine?: DeterministicTerminalCleanerEngine);
    open(): void;
    close(): void;
    isOpen(): boolean;
    setViewMode(mode: TerminalCleanerDashboardViewMode): void;
    cycleViewMode(): TerminalCleanerDashboardViewMode;
    handleKey(key: string): {
        action: "render" | "close" | "none";
        viewMode: TerminalCleanerDashboardViewMode;
    };
    render(): string;
}
