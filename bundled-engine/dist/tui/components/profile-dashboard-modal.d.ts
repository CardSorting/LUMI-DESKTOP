/**
 * profile-dashboard-modal.ts
 *
 * Interactive terminal TUI modal component for browsing agent profiles,
 * blueprints, session bindings, and SLA health audits (Target #76 / ADR-119).
 */
import { BroccoliProfileSubstrate } from "../../sessions/extensions/profiles/broccoli-profile-substrate.js";
import { DeterministicProfileEngine } from "../../agents/extensions/profiles/deterministic-profile-engine.js";
export type ProfileDashboardViewMode = "profiles" | "blueprints" | "bindings" | "health" | "raw";
export declare class ProfileDashboardModal {
    private readonly substrate;
    private readonly engine;
    private viewMode;
    private selectedIndex;
    private isVisible;
    constructor(substrate: BroccoliProfileSubstrate, engine: DeterministicProfileEngine);
    open(): void;
    close(): void;
    isOpen(): boolean;
    setViewMode(mode: ProfileDashboardViewMode): void;
    cycleViewMode(): ProfileDashboardViewMode;
    handleKey(key: string): {
        action: "render" | "close" | "none";
        viewMode: ProfileDashboardViewMode;
    };
    render(): string;
}
