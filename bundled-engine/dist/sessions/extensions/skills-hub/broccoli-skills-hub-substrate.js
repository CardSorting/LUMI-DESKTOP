/**
 * broccoli-skills-hub-substrate.ts
 *
 * In-memory Broccolidb repository for installed skill packages, remote manifests,
 * quarantine isolation vaults, and audit logs (Phase 89 / ADR-041).
 */
export class BroccoliSkillsHubSubstrate {
    installed;
    quarantined;
    manifests;
    history;
    constructor() {
        this.installed = new Map();
        this.quarantined = new Map();
        this.manifests = new Map();
        this.history = [];
    }
    recordInstallation(result, pkg) {
        this.history.push(result);
        if (result.success && pkg) {
            this.installed.set(pkg.id, pkg);
            this.quarantined.delete(pkg.id);
        }
        else if (result.quarantined && pkg) {
            this.quarantined.set(pkg.id, pkg);
            this.installed.delete(pkg.id);
        }
        if (this.history.length > 200) {
            this.history.shift();
        }
    }
    storeManifest(manifest) {
        this.manifests.set(manifest.registryUrl, manifest);
    }
    listInstalled() {
        return Array.from(this.installed.values());
    }
    listQuarantined() {
        return Array.from(this.quarantined.values());
    }
    listHistory(limit = 20) {
        return this.history.slice(-limit);
    }
    exportSnapshot() {
        let totalCached = 0;
        for (const m of this.manifests.values()) {
            totalCached += m.packages.length;
        }
        return {
            totalInstalled: this.installed.size,
            totalQuarantined: this.quarantined.size,
            activeRegistries: this.manifests.size,
            totalCachedPackages: totalCached,
            lastSyncTimestamp: Date.now(),
            timestamp: Date.now(),
        };
    }
    importSnapshot(snapshot) {
        // Retain only elements within snapshot bounds
        if (snapshot.totalInstalled === 0) {
            this.installed.clear();
        }
        if (snapshot.totalQuarantined === 0) {
            this.quarantined.clear();
        }
    }
    clear() {
        this.installed.clear();
        this.quarantined.clear();
        this.manifests.clear();
        this.history = [];
    }
}
