/**
 * broccoli-stealth-browser-substrate.ts
 *
 * In-memory Broccolidb substrate repository maintaining tabs, element ref indexes,
 * cookie jars, local storage vaults, anti-fingerprint profiles, and navigation histories
 * (Phase 111 / ADR-087 / Target #44).
 */
import type { StealthBrowserTab, CookieRecord, StorageEntry, StealthFingerprintProfile, StealthBrowserLogRecord, StealthBrowserWorkspaceSnapshot, AccessibilitySnapshot } from "../../../core/contracts/stealth-browser.contracts.js";
export declare class BroccoliStealthBrowserSubstrate {
    private readonly tabs;
    private activeTabId;
    private readonly cookies;
    private readonly storage;
    private readonly logs;
    private readonly snapshots;
    private fingerprintProfile;
    private totalNavigations;
    private totalRefInteractions;
    private totalSnapshotsCaptured;
    private maxLogCapacity;
    constructor(maxLogCapacity?: number);
    setFingerprintProfile(profile: StealthFingerprintProfile): void;
    getFingerprintProfile(): StealthFingerprintProfile | null;
    createTab(tab: StealthBrowserTab): void;
    getTab(tabId: string): StealthBrowserTab | undefined;
    getActiveTab(): StealthBrowserTab | undefined;
    setActiveTab(tabId: string): boolean;
    updateTab(tabId: string, updates: Partial<StealthBrowserTab>): boolean;
    closeTab(tabId: string): boolean;
    listTabs(): readonly StealthBrowserTab[];
    saveSnapshot(snapshot: AccessibilitySnapshot): void;
    getSnapshot(tabId: string): AccessibilitySnapshot | undefined;
    setCookie(cookie: CookieRecord): void;
    getCookies(domain?: string): readonly CookieRecord[];
    clearCookies(): void;
    setStorageItem(entry: StorageEntry): void;
    getStorage(domain: string, storageType: "localStorage" | "sessionStorage"): readonly StorageEntry[];
    clearStorage(): void;
    recordLog(log: Omit<StealthBrowserLogRecord, "recordId" | "timestamp">): void;
    getMetrics(): {
        activeTabsCount: number;
        totalNavigations: number;
        totalRefInteractions: number;
        totalSnapshotsCaptured: number;
        totalCookies: number;
        totalStorageEntries: number;
        loggedEventsCount: number;
    };
    getRecentLogs(limit?: number): readonly StealthBrowserLogRecord[];
    createSnapshot(snapshotId: string): StealthBrowserWorkspaceSnapshot;
    restoreSnapshot(snapshot: StealthBrowserWorkspaceSnapshot): void;
    clear(): void;
}
