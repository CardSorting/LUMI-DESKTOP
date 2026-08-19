/**
 * broccoli-skin-substrate.ts
 *
 * In-memory Broccolidb repository for active terminal skin configurations, custom presets, and themes (Phase 100 / ADR-054).
 */
import type { SkinWorkspaceSnapshot, TerminalSkinPreset } from "../../../core/contracts/terminal-skin.contracts.js";
export declare class BroccoliSkinSubstrate {
    private activeSkin;
    private customPresets;
    constructor();
    getActiveSkin(): string;
    setActiveSkin(name: string): void;
    setCustomPreset(preset: TerminalSkinPreset): void;
    getCustomPreset(name: string): TerminalSkinPreset | undefined;
    getAllCustomPresets(): readonly TerminalSkinPreset[];
    exportSnapshot(): SkinWorkspaceSnapshot;
    importSnapshot(snapshot: SkinWorkspaceSnapshot): void;
    clear(): void;
}
