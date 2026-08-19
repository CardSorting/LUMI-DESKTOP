/**
 * terminal-skin-supervisor.ts
 *
 * Master supervisor coordinating active theme loading, banner rendering,
 * spinner animation ticks, and palette resolution (Phase 100 / ADR-054).
 */
import type { BannerRenderOptions, SkinPalette, TerminalSkinPreset } from "../../../core/contracts/terminal-skin.contracts.js";
import { DeterministicSkinEngine } from "../../../tooling/extensions/skin/deterministic-skin-engine.js";
import { BroccoliSkinSubstrate } from "../../../sessions/extensions/skin/broccoli-skin-substrate.js";
export declare class TerminalSkinSupervisor {
    private engine;
    private substrate;
    constructor(engine: DeterministicSkinEngine, substrate: BroccoliSkinSubstrate);
    getActiveSkinName(): string;
    setActiveSkinName(name: string): boolean;
    renderWelcomeBanner(options?: BannerRenderOptions): string;
    getSpinnerAnimation(tickIndex: number, phase?: "waiting" | "thinking"): string;
    getThemePalette(skinName?: string, isLightMode?: boolean): SkinPalette;
    registerCustomTheme(preset: TerminalSkinPreset): void;
    listAvailableThemes(): readonly TerminalSkinPreset[];
}
