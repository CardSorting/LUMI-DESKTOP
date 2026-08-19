/**
 * self-repo-guard-dashboard-modal.ts
 *
 * Interactive terminal TUI modal component for browsing self-repository mutation incidents,
 * Git command safety metrics, and root protection configuration (Phase 138 / ADR-114 / Target #78).
 */
import { BroccoliSelfRepoGuardSubstrate } from "../../sessions/extensions/self_repo_guard/broccoli-self-repo-guard-substrate.js";
import { DeterministicSelfRepoGuardEngine } from "../../agents/extensions/self_repo_guard/deterministic-self-repo-guard-engine.js";
export type SelfRepoGuardDashboardViewMode = "overview" | "incidents" | "config" | "health" | "raw";
export declare class SelfRepoGuardDashboardModal {
    private readonly substrate;
    private readonly engine;
    private viewMode;
    private selectedIndex;
    private isVisible;
    constructor(substrate: BroccoliSelfRepoGuardSubstrate, engine?: DeterministicSelfRepoGuardEngine);
    open(): void;
    close(): void;
    isOpen(): boolean;
    setViewMode(mode: SelfRepoGuardDashboardViewMode): void;
    cycleViewMode(): SelfRepoGuardDashboardViewMode;
    handleKey(key: string): {
        action: "render" | "close" | "none";
        viewMode: SelfRepoGuardDashboardViewMode;
    };
    render(): string;
}
