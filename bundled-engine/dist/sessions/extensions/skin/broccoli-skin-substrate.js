/**
 * broccoli-skin-substrate.ts
 *
 * In-memory Broccolidb repository for active terminal skin configurations, custom presets, and themes (Phase 100 / ADR-054).
 */
export class BroccoliSkinSubstrate {
    activeSkin;
    customPresets;
    constructor() {
        this.activeSkin = "default";
        this.customPresets = new Map();
    }
    getActiveSkin() {
        return this.activeSkin;
    }
    setActiveSkin(name) {
        this.activeSkin = name;
    }
    setCustomPreset(preset) {
        this.customPresets.set(preset.name, preset);
    }
    getCustomPreset(name) {
        return this.customPresets.get(name);
    }
    getAllCustomPresets() {
        return Array.from(this.customPresets.values());
    }
    exportSnapshot() {
        return {
            activeSkin: this.activeSkin,
            customPresets: Array.from(this.customPresets.values()),
            timestamp: Date.now(),
        };
    }
    importSnapshot(snapshot) {
        this.activeSkin = snapshot.activeSkin || "default";
        this.customPresets.clear();
        for (let i = 0; i < snapshot.customPresets.length; i++) {
            const preset = snapshot.customPresets[i];
            this.customPresets.set(preset.name, preset);
        }
    }
    clear() {
        this.activeSkin = "default";
        this.customPresets.clear();
    }
}
