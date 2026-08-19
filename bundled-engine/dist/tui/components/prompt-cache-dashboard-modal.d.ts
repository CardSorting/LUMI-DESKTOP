/**
 * prompt-cache-dashboard-modal.ts
 *
 * Interactive terminal TUI modal component for inspecting prompt cache envelopes,
 * breakpoints alignment, reasoning sanitizations, and health posture (Phase 93 / ADR-045 / Target #82).
 */
import { BroccoliPromptCacheSubstrate } from "../../sessions/extensions/prompt/broccoli-prompt-cache-substrate.js";
import { DeterministicPromptCacher } from "../../tooling/extensions/prompt/deterministic-prompt-cacher.js";
export type PromptCacheDashboardViewMode = "overview" | "breakpoints" | "config" | "health" | "raw";
export declare class PromptCacheDashboardModal {
    private readonly substrate;
    private readonly cacher;
    private viewMode;
    private selectedIndex;
    private isVisible;
    constructor(substrate: BroccoliPromptCacheSubstrate, cacher?: DeterministicPromptCacher);
    open(): void;
    close(): void;
    isOpen(): boolean;
    setViewMode(mode: PromptCacheDashboardViewMode): void;
    cycleViewMode(): PromptCacheDashboardViewMode;
    handleKey(key: string): {
        action: "render" | "close" | "none";
        viewMode: PromptCacheDashboardViewMode;
    };
    render(): string;
}
