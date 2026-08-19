/**
 * terminal-skin-supervisor.ts
 *
 * Master supervisor coordinating active theme loading, banner rendering,
 * spinner animation ticks, and palette resolution (Phase 100 / ADR-054).
 */
import { DeterministicSkinEngine } from "../../../tooling/extensions/skin/deterministic-skin-engine.js";
import { BroccoliSkinSubstrate } from "../../../sessions/extensions/skin/broccoli-skin-substrate.js";
export class TerminalSkinSupervisor {
    engine;
    substrate;
    constructor(engine, substrate) {
        this.engine = engine;
        this.substrate = substrate;
    }
    getActiveSkinName() {
        return this.substrate.getActiveSkin();
    }
    setActiveSkinName(name) {
        const preset = this.engine.getPreset(name);
        if (!preset) {
            return false;
        }
        this.substrate.setActiveSkin(name);
        return true;
    }
    renderWelcomeBanner(options = {}) {
        const activeSkin = options.activeSkinName || this.substrate.getActiveSkin();
        return this.engine.renderBanner({
            ...options,
            activeSkinName: activeSkin,
        });
    }
    getSpinnerAnimation(tickIndex, phase = "waiting") {
        const activeSkin = this.substrate.getActiveSkin();
        return this.engine.getSpinnerFrame(tickIndex, phase, activeSkin);
    }
    getThemePalette(skinName, isLightMode = false) {
        const targetSkin = skinName || this.substrate.getActiveSkin();
        return this.engine.resolvePalette(targetSkin, isLightMode);
    }
    registerCustomTheme(preset) {
        this.engine.registerCustomPreset(preset);
        this.substrate.setCustomPreset(preset);
    }
    listAvailableThemes() {
        return this.engine.getAllPresets();
    }
}
