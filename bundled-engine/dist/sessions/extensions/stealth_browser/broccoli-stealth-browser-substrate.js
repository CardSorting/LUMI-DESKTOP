/**
 * broccoli-stealth-browser-substrate.ts
 *
 * In-memory Broccolidb substrate repository maintaining tabs, element ref indexes,
 * cookie jars, local storage vaults, anti-fingerprint profiles, and navigation histories
 * (Phase 111 / ADR-087 / Target #44).
 */
export class BroccoliStealthBrowserSubstrate {
    tabs = new Map();
    activeTabId = null;
    cookies = [];
    storage = [];
    logs = [];
    snapshots = new Map();
    fingerprintProfile = null;
    totalNavigations = 0;
    totalRefInteractions = 0;
    totalSnapshotsCaptured = 0;
    maxLogCapacity = 5000;
    constructor(maxLogCapacity = 5000) {
        this.maxLogCapacity = maxLogCapacity;
    }
    setFingerprintProfile(profile) {
        this.fingerprintProfile = profile;
    }
    getFingerprintProfile() {
        return this.fingerprintProfile;
    }
    createTab(tab) {
        this.tabs.set(tab.tabId, tab);
        if (!this.activeTabId || tab.isActive) {
            this.setActiveTab(tab.tabId);
        }
    }
    getTab(tabId) {
        return this.tabs.get(tabId);
    }
    getActiveTab() {
        if (!this.activeTabId)
            return undefined;
        return this.tabs.get(this.activeTabId);
    }
    setActiveTab(tabId) {
        if (!this.tabs.has(tabId))
            return false;
        for (const [id, tab] of this.tabs.entries()) {
            if (id === tabId) {
                this.tabs.set(id, { ...tab, isActive: true, updatedAt: Date.now() });
            }
            else if (tab.isActive) {
                this.tabs.set(id, { ...tab, isActive: false, updatedAt: Date.now() });
            }
        }
        this.activeTabId = tabId;
        return true;
    }
    updateTab(tabId, updates) {
        const existing = this.tabs.get(tabId);
        if (!existing)
            return false;
        this.tabs.set(tabId, { ...existing, ...updates, updatedAt: Date.now() });
        return true;
    }
    closeTab(tabId) {
        const deleted = this.tabs.delete(tabId);
        this.snapshots.delete(tabId);
        if (this.activeTabId === tabId) {
            const nextTab = this.tabs.keys().next().value;
            this.activeTabId = nextTab || null;
            if (nextTab) {
                this.setActiveTab(nextTab);
            }
        }
        return deleted;
    }
    listTabs() {
        return Array.from(this.tabs.values());
    }
    saveSnapshot(snapshot) {
        this.totalSnapshotsCaptured++;
        this.snapshots.set(snapshot.tabId, snapshot);
    }
    getSnapshot(tabId) {
        return this.snapshots.get(tabId);
    }
    // Cookie Jar operations
    setCookie(cookie) {
        const idx = this.cookies.findIndex((c) => c.name === cookie.name && c.domain === cookie.domain && c.path === cookie.path);
        if (idx >= 0) {
            this.cookies[idx] = cookie;
        }
        else {
            this.cookies.push(cookie);
        }
    }
    getCookies(domain) {
        if (!domain)
            return [...this.cookies];
        return this.cookies.filter((c) => c.domain.includes(domain) || domain.includes(c.domain));
    }
    clearCookies() {
        this.cookies.length = 0;
    }
    // Local/Session Storage operations
    setStorageItem(entry) {
        const idx = this.storage.findIndex((s) => s.key === entry.key && s.domain === entry.domain && s.storageType === entry.storageType);
        if (idx >= 0) {
            this.storage[idx] = entry;
        }
        else {
            this.storage.push(entry);
        }
    }
    getStorage(domain, storageType) {
        return this.storage.filter((s) => s.domain === domain && s.storageType === storageType);
    }
    clearStorage() {
        this.storage.length = 0;
    }
    // Logging & Metrics
    recordLog(log) {
        if (log.action === "navigate")
            this.totalNavigations++;
        if (log.action === "interact_ref")
            this.totalRefInteractions++;
        const entry = {
            recordId: `log-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            timestamp: Date.now(),
            ...log,
        };
        this.logs.push(entry);
        if (this.logs.length > this.maxLogCapacity) {
            this.logs.splice(0, this.logs.length - this.maxLogCapacity);
        }
    }
    getMetrics() {
        return {
            activeTabsCount: this.tabs.size,
            totalNavigations: this.totalNavigations,
            totalRefInteractions: this.totalRefInteractions,
            totalSnapshotsCaptured: this.totalSnapshotsCaptured,
            totalCookies: this.cookies.length,
            totalStorageEntries: this.storage.length,
            loggedEventsCount: this.logs.length,
        };
    }
    getRecentLogs(limit = 50) {
        return this.logs.slice(-limit);
    }
    createSnapshot(snapshotId) {
        return {
            snapshotId,
            timestamp: Date.now(),
            activeTabId: this.activeTabId || undefined,
            tabs: Array.from(this.tabs.values()),
            cookies: [...this.cookies],
            storage: [...this.storage],
            recentLogs: [...this.logs],
            fingerprintProfile: this.fingerprintProfile ? { ...this.fingerprintProfile } : undefined,
        };
    }
    restoreSnapshot(snapshot) {
        this.tabs.clear();
        for (const tab of snapshot.tabs) {
            this.tabs.set(tab.tabId, tab);
        }
        this.activeTabId = snapshot.activeTabId || null;
        this.cookies.length = 0;
        this.cookies.push(...snapshot.cookies);
        this.storage.length = 0;
        this.storage.push(...snapshot.storage);
        this.logs.length = 0;
        this.logs.push(...snapshot.recentLogs);
        this.fingerprintProfile = snapshot.fingerprintProfile ? { ...snapshot.fingerprintProfile } : null;
    }
    clear() {
        this.tabs.clear();
        this.snapshots.clear();
        this.activeTabId = null;
        this.cookies.length = 0;
        this.storage.length = 0;
        this.logs.length = 0;
        this.fingerprintProfile = null;
        this.totalNavigations = 0;
        this.totalRefInteractions = 0;
        this.totalSnapshotsCaptured = 0;
    }
}
