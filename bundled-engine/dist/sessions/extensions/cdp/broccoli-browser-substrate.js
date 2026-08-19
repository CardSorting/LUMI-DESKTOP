const MAX_CONSOLE_MESSAGES = 100;
const MAX_NETWORK_REQUESTS = 100;
const MAX_DIALOG_HISTORY = 50;
/**
 * Zero-GC in-memory cache of browser targets, dialog events, console logs,
 * and network requests stored directly in Broccolidb session memory.
 */
export class BroccoliBrowserSubstrate {
    targets = new Map();
    activeTargetId;
    pendingDialogs = new Map();
    dialogHistory = [];
    consoleMessages = [];
    networkRequests = [];
    domSnapshotCache = new Map();
    addTarget(target) {
        this.targets.set(target.targetId, target);
        if (!this.activeTargetId || target.type === "page") {
            this.activeTargetId = target.targetId;
        }
    }
    removeTarget(targetId) {
        this.targets.delete(targetId);
        this.domSnapshotCache.delete(targetId);
        if (this.activeTargetId === targetId) {
            const first = Array.from(this.targets.values()).find((t) => t.type === "page");
            this.activeTargetId = first?.targetId;
        }
    }
    getTarget(targetId) {
        return this.targets.get(targetId);
    }
    listTargets() {
        return Array.from(this.targets.values());
    }
    getActiveTarget() {
        return this.activeTargetId ? this.targets.get(this.activeTargetId) : undefined;
    }
    setActiveTarget(targetId) {
        if (this.targets.has(targetId)) {
            this.activeTargetId = targetId;
        }
    }
    addDialog(dialog) {
        this.pendingDialogs.set(dialog.id, dialog);
    }
    updateDialog(dialogId, status, responseText) {
        const dialog = this.pendingDialogs.get(dialogId);
        if (dialog) {
            this.pendingDialogs.delete(dialogId);
            const updated = {
                ...dialog,
                status,
                responseText,
            };
            this.dialogHistory.push(updated);
            if (this.dialogHistory.length > MAX_DIALOG_HISTORY) {
                this.dialogHistory.shift();
            }
        }
    }
    getPendingDialogs() {
        return Array.from(this.pendingDialogs.values());
    }
    getDialogHistory() {
        return this.dialogHistory;
    }
    recordConsoleMessage(message) {
        this.consoleMessages.push(message);
        if (this.consoleMessages.length > MAX_CONSOLE_MESSAGES) {
            this.consoleMessages.shift();
        }
    }
    listConsoleMessages(targetId, limit = 50) {
        let list = this.consoleMessages;
        if (targetId) {
            list = list.filter((m) => m.targetId === targetId);
        }
        return list.slice(-limit);
    }
    recordNetworkRequest(request) {
        this.networkRequests.push(request);
        if (this.networkRequests.length > MAX_NETWORK_REQUESTS) {
            this.networkRequests.shift();
        }
    }
    listNetworkRequests(targetId, limit = 50) {
        let list = this.networkRequests;
        if (targetId) {
            list = list.filter((r) => r.targetId === targetId);
        }
        return list.slice(-limit);
    }
    cacheDomSnapshot(targetId, snapshot) {
        this.domSnapshotCache.set(targetId, snapshot);
    }
    getCachedDomSnapshot(targetId) {
        return this.domSnapshotCache.get(targetId);
    }
    clear() {
        this.targets.clear();
        this.activeTargetId = undefined;
        this.pendingDialogs.clear();
        this.dialogHistory.length = 0;
        this.consoleMessages.length = 0;
        this.networkRequests.length = 0;
        this.domSnapshotCache.clear();
    }
}
