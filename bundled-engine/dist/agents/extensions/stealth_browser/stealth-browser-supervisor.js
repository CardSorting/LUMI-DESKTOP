/**
 * stealth-browser-supervisor.ts
 *
 * Master supervisor coordinating tab management, navigation, accessibility snapshots,
 * ref interaction dispatch, cookie storage, and stealth anti-detection (Phase 111 / ADR-087 / Target #44).
 */
import { DEFAULT_VIEWPORT, } from "../../../core/contracts/stealth-browser.contracts.js";
export class StealthBrowserSupervisor {
    substrate;
    browserEngine;
    rewriteLoopback = true;
    constructor(substrate, browserEngine, options = {}) {
        this.substrate = substrate;
        this.browserEngine = browserEngine;
        this.rewriteLoopback = options.rewriteLoopback ?? true;
        // Initialize deterministic profile
        const profile = this.browserEngine.createFingerprintProfile(options.profileName || "default");
        this.substrate.setFingerprintProfile(profile);
    }
    /**
     * Open or navigate active tab.
     */
    navigate(url, tabId) {
        const urlRewrite = this.browserEngine.rewriteLoopbackUrl(url, this.rewriteLoopback);
        const targetUrl = urlRewrite.rewrittenUrl;
        const now = Date.now();
        let tab = tabId ? this.substrate.getTab(tabId) : this.substrate.getActiveTab();
        if (!tab) {
            const newTabId = tabId || `tab-${now}-${Math.random().toString(36).slice(2, 6)}`;
            tab = {
                tabId: newTabId,
                url: targetUrl,
                title: `Page on ${targetUrl}`,
                isActive: true,
                createdAt: now,
                updatedAt: now,
                viewport: DEFAULT_VIEWPORT,
            };
            this.substrate.createTab(tab);
        }
        else {
            this.substrate.updateTab(tab.tabId, {
                url: targetUrl,
                title: `Page on ${targetUrl}`,
                updatedAt: now,
            });
            tab = this.substrate.getTab(tab.tabId);
        }
        this.substrate.recordLog({
            tabId: tab.tabId,
            action: "navigate",
            targetUrl,
            durationMs: 5,
            success: true,
        });
        return { tab, urlRewrite };
    }
    /**
     * Capture accessibility snapshot of current tab.
     */
    captureSnapshot(tabId, simulatedNodes) {
        const tab = tabId ? this.substrate.getTab(tabId) : this.substrate.getActiveTab();
        const effectiveTabId = tab?.tabId || "tab-default";
        const url = tab?.url || "about:blank";
        const title = tab?.title || "Blank Tab";
        const defaultNodes = [
            {
                role: "heading",
                name: "Welcome to Dashboard",
            },
            {
                role: "textbox",
                name: "Search or enter query",
                value: "",
            },
            {
                role: "button",
                name: "Submit Query",
            },
            {
                role: "link",
                name: "Documentation & Guides",
            },
        ];
        const nodes = simulatedNodes || defaultNodes;
        const snapshot = this.browserEngine.buildAccessibilitySnapshot(effectiveTabId, url, title, nodes);
        this.substrate.saveSnapshot(snapshot);
        return snapshot;
    }
    /**
     * Execute interaction on accessibility ref element.
     */
    interactWithRef(refId, action, inputValue, tabId) {
        const activeTab = tabId ? this.substrate.getTab(tabId) : this.substrate.getActiveTab();
        const effectiveTabId = activeTab?.tabId || "tab-default";
        let snapshot = this.substrate.getSnapshot(effectiveTabId);
        if (!snapshot) {
            snapshot = this.captureSnapshot(effectiveTabId);
        }
        const result = this.browserEngine.interactWithRef(snapshot, refId, action, inputValue);
        this.substrate.recordLog({
            tabId: effectiveTabId,
            action: "interact_ref",
            refId,
            durationMs: result.durationMs,
            success: result.success,
        });
        if (result.navigationOccurred && result.newUrl) {
            this.navigate(result.newUrl, effectiveTabId);
        }
        return result;
    }
    // Multi-tab operations
    openTab(url = "about:blank") {
        const newTabId = `tab-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        const { tab } = this.navigate(url, newTabId);
        return tab;
    }
    switchTab(tabId) {
        return this.substrate.setActiveTab(tabId);
    }
    closeTab(tabId) {
        return this.substrate.closeTab(tabId);
    }
    listTabs() {
        return this.substrate.listTabs();
    }
    // Storage and cookie helpers
    setCookie(cookie) {
        this.substrate.setCookie(cookie);
    }
    getCookies(domain) {
        return this.substrate.getCookies(domain);
    }
    setStorageItem(entry) {
        this.substrate.setStorageItem(entry);
    }
    getStorage(domain, storageType) {
        return this.substrate.getStorage(domain, storageType);
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    getRecentLogs(limit = 50) {
        return this.substrate.getRecentLogs(limit);
    }
    getFingerprintProfile() {
        return this.substrate.getFingerprintProfile();
    }
}
