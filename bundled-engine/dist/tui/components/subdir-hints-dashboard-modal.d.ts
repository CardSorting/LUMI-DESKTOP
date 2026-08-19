/**
 * subdir-hints-dashboard-modal.ts
 *
 * Interactive terminal TUI modal component for inspecting discovered subdirectory hints,
 * loaded directories, virtual rules, and health posture (Phase 129 / ADR-105 / Target #84).
 */
import { BroccoliSubdirHintsSubstrate } from "../../sessions/extensions/subdir_hints/broccoli-subdir-hints-substrate.js";
import { DeterministicSubdirHintEngine } from "../../agents/extensions/subdir_hints/deterministic-subdir-hint-engine.js";
export type SubdirHintsDashboardViewMode = "overview" | "hints" | "config" | "health" | "raw";
export declare class SubdirHintsDashboardModal {
    private readonly substrate;
    private readonly engine;
    private viewMode;
    private selectedIndex;
    private isVisible;
    constructor(substrate: BroccoliSubdirHintsSubstrate, engine?: DeterministicSubdirHintEngine);
    open(): void;
    close(): void;
    isOpen(): boolean;
    setViewMode(mode: SubdirHintsDashboardViewMode): void;
    cycleViewMode(): SubdirHintsDashboardViewMode;
    handleKey(key: string): {
        action: "render" | "close" | "none";
        viewMode: SubdirHintsDashboardViewMode;
    };
    render(): string;
}
