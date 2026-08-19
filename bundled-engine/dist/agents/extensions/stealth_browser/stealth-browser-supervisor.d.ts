/**
 * stealth-browser-supervisor.ts
 *
 * Master supervisor coordinating tab management, navigation, accessibility snapshots,
 * ref interaction dispatch, cookie storage, and stealth anti-detection (Phase 111 / ADR-087 / Target #44).
 */
import type { BroccoliStealthBrowserSubstrate } from "../../../sessions/extensions/stealth_browser/broccoli-stealth-browser-substrate.js";
import type { DeterministicStealthBrowser } from "./deterministic-stealth-browser.js";
import { type StealthBrowserTab, type AccessibilitySnapshot, type RefInteractionAction, type RefInteractionResult, type CookieRecord, type StorageEntry, type UrlRewriteResult } from "../../../core/contracts/stealth-browser.contracts.js";
export declare class StealthBrowserSupervisor {
    private readonly substrate;
    private readonly browserEngine;
    private rewriteLoopback;
    constructor(substrate: BroccoliStealthBrowserSubstrate, browserEngine: DeterministicStealthBrowser, options?: {
        rewriteLoopback?: boolean;
        profileName?: string;
    });
    /**
     * Open or navigate active tab.
     */
    navigate(url: string, tabId?: string): {
        tab: StealthBrowserTab;
        urlRewrite: UrlRewriteResult;
    };
    /**
     * Capture accessibility snapshot of current tab.
     */
    captureSnapshot(tabId?: string, simulatedNodes?: readonly {
        role: string;
        name: string;
        value?: string;
        disabled?: boolean;
        checked?: boolean;
        children?: any[];
    }[]): AccessibilitySnapshot;
    /**
     * Execute interaction on accessibility ref element.
     */
    interactWithRef(refId: string, action: RefInteractionAction, inputValue?: string, tabId?: string): RefInteractionResult;
    openTab(url?: string): StealthBrowserTab;
    switchTab(tabId: string): boolean;
    closeTab(tabId: string): boolean;
    listTabs(): readonly StealthBrowserTab[];
    setCookie(cookie: CookieRecord): void;
    getCookies(domain?: string): readonly CookieRecord[];
    setStorageItem(entry: StorageEntry): void;
    getStorage(domain: string, storageType: "localStorage" | "sessionStorage"): readonly StorageEntry[];
    getMetrics(): {
        activeTabsCount: number;
        totalNavigations: number;
        totalRefInteractions: number;
        totalSnapshotsCaptured: number;
        totalCookies: number;
        totalStorageEntries: number;
        loggedEventsCount: number;
    };
    getRecentLogs(limit?: number): readonly import("../../../core/contracts/stealth-browser.contracts.js").StealthBrowserLogRecord[];
    getFingerprintProfile(): import("../../../core/contracts/stealth-browser.contracts.js").StealthFingerprintProfile | null;
}
