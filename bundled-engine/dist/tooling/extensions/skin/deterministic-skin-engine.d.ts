/**
 * deterministic-skin-engine.ts
 *
 * Deterministic terminal UI skin engine, theme palette resolver, and banner renderer (Phase 100 / ADR-054).
 */
import type { BannerRenderOptions, SkinPalette, TerminalSkinPreset } from "../../../core/contracts/terminal-skin.contracts.js";
export declare class DeterministicSkinEngine {
    private presets;
    constructor();
    private initializeBuiltinPresets;
    /**
     * Converts a Hex color code into TrueColor (24-bit) ANSI escape sequence.
     */
    hexToAnsi(hex: string, isBackground?: boolean): string;
    /**
     * Resolves the complete color palette for a given skin name.
     */
    resolvePalette(skinName?: string, isLightMode?: boolean): SkinPalette;
    /**
     * Generates a deterministic Kawaii animated spinner frame string.
     */
    getSpinnerFrame(tickIndex: number, phase?: "waiting" | "thinking", skinName?: string): string;
    /**
     * Renders a flicker-free ASCII art welcome banner.
     */
    renderBanner(options?: BannerRenderOptions): string;
    registerCustomPreset(preset: TerminalSkinPreset): void;
    getPreset(name: string): TerminalSkinPreset | undefined;
    getAllPresets(): readonly TerminalSkinPreset[];
}
