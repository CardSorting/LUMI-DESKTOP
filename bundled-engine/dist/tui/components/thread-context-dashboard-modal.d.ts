/**
 * thread-context-dashboard-modal.ts
 *
 * Interactive terminal TUI modal component for browsing async thread contexts,
 * execution dispatch audit trails, security callback inheritance, and SLA health (Phase 133 / ADR-109 / Target #66).
 */
import { BroccoliThreadContextSubstrate } from "../../sessions/extensions/thread_context/broccoli-thread-context-substrate.js";
import { DeterministicThreadContextEngine } from "../../agents/extensions/thread_context/deterministic-thread-context-engine.js";
export type ThreadContextDashboardViewMode = "contexts" | "dispatches" | "security" | "health" | "raw";
export declare class ThreadContextDashboardModal {
    private readonly substrate;
    private readonly engine;
    private viewMode;
    private selectedIndex;
    private isVisible;
    constructor(substrate: BroccoliThreadContextSubstrate, engine?: DeterministicThreadContextEngine);
    open(): void;
    close(): void;
    isOpen(): boolean;
    setViewMode(mode: ThreadContextDashboardViewMode): void;
    cycleViewMode(): ThreadContextDashboardViewMode;
    handleKey(key: string): {
        action: "render" | "close" | "none";
        viewMode: ThreadContextDashboardViewMode;
    };
    render(): string;
}
