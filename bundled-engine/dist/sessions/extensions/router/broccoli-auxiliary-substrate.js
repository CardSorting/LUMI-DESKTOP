/**
 * broccoli-auxiliary-substrate.ts
 *
 * In-memory Broccolidb repository for dynamic auxiliary provider configs,
 * task overrides, and fallback routing tables (Phase 101 / ADR-055).
 */
export class BroccoliAuxiliarySubstrate {
    providers;
    taskOverrides;
    freeOnly;
    constructor() {
        this.providers = new Map();
        this.taskOverrides = new Map();
        this.freeOnly = false;
    }
    addProvider(config) {
        this.providers.set(config.provider, config);
    }
    removeProvider(provider) {
        return this.providers.delete(provider);
    }
    getProvider(provider) {
        return this.providers.get(provider);
    }
    getAllProviders() {
        return Array.from(this.providers.values());
    }
    setOverride(taskType, config) {
        this.taskOverrides.set(taskType, config);
    }
    removeOverride(taskType) {
        this.taskOverrides.delete(taskType);
    }
    getOverride(taskType) {
        return this.taskOverrides.get(taskType);
    }
    getAllOverrides() {
        const obj = {};
        for (const [key, value] of this.taskOverrides.entries()) {
            obj[key] = value;
        }
        return obj;
    }
    setFreeOnly(enabled) {
        this.freeOnly = enabled;
    }
    getFreeOnly() {
        return this.freeOnly;
    }
    exportSnapshot() {
        return {
            providers: Array.from(this.providers.values()),
            taskOverrides: this.getAllOverrides(),
            freeOnly: this.freeOnly,
            timestamp: Date.now(),
        };
    }
    importSnapshot(snapshot) {
        this.providers.clear();
        for (let i = 0; i < snapshot.providers.length; i++) {
            const p = snapshot.providers[i];
            this.providers.set(p.provider, p);
        }
        this.taskOverrides.clear();
        if (snapshot.taskOverrides) {
            for (const [key, value] of Object.entries(snapshot.taskOverrides)) {
                this.taskOverrides.set(key, value);
            }
        }
        this.freeOnly = Boolean(snapshot.freeOnly);
    }
    clear() {
        this.providers.clear();
        this.taskOverrides.clear();
        this.freeOnly = false;
    }
}
