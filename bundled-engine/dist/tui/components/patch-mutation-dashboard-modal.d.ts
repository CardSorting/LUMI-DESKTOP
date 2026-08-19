/**
 * patch-mutation-dashboard-modal.ts
 *
 * Interactive terminal TUI modal component for browsing staged file mutations,
 * diff previews, transactional status, and mutation health metrics (Phase 77 / ADR-029 / Target #74).
 */
import { BroccoliPatchSubstrate } from "../../sessions/extensions/patch/broccoli-patch-substrate.js";
import { DeterministicPatchEngine } from "../../tooling/extensions/patch/deterministic-patch-engine.js";
export type PatchMutationDashboardViewMode = "overview" | "staged" | "diffs" | "health" | "raw";
export declare class PatchMutationDashboardModal {
    private readonly substrate;
    private readonly patchEngine;
    private viewMode;
    private selectedIndex;
    private isVisible;
    constructor(substrate: BroccoliPatchSubstrate, patchEngine?: DeterministicPatchEngine);
    open(): void;
    close(): void;
    isOpen(): boolean;
    setViewMode(mode: PatchMutationDashboardViewMode): void;
    cycleViewMode(): PatchMutationDashboardViewMode;
    handleKey(key: string): {
        action: "render" | "close" | "none";
        viewMode: PatchMutationDashboardViewMode;
    };
    render(): string;
}
