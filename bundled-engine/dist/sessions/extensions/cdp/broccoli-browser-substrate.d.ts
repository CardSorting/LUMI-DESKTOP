import type { CdpTarget, CdpDialogEvent, CdpDialogStatus, CdpConsoleMessage, CdpNetworkRequest, CdpDomSnapshot, IBroccoliBrowserSubstrate } from "../../../core/contracts/cdp.contracts.js";
/**
 * Zero-GC in-memory cache of browser targets, dialog events, console logs,
 * and network requests stored directly in Broccolidb session memory.
 */
export declare class BroccoliBrowserSubstrate implements IBroccoliBrowserSubstrate {
    private readonly targets;
    private activeTargetId?;
    private readonly pendingDialogs;
    private readonly dialogHistory;
    private readonly consoleMessages;
    private readonly networkRequests;
    private readonly domSnapshotCache;
    addTarget(target: CdpTarget): void;
    removeTarget(targetId: string): void;
    getTarget(targetId: string): CdpTarget | undefined;
    listTargets(): readonly CdpTarget[];
    getActiveTarget(): CdpTarget | undefined;
    setActiveTarget(targetId: string): void;
    addDialog(dialog: CdpDialogEvent): void;
    updateDialog(dialogId: string, status: CdpDialogStatus, responseText?: string): void;
    getPendingDialogs(): readonly CdpDialogEvent[];
    getDialogHistory(): readonly CdpDialogEvent[];
    recordConsoleMessage(message: CdpConsoleMessage): void;
    listConsoleMessages(targetId?: string, limit?: number): readonly CdpConsoleMessage[];
    recordNetworkRequest(request: CdpNetworkRequest): void;
    listNetworkRequests(targetId?: string, limit?: number): readonly CdpNetworkRequest[];
    cacheDomSnapshot(targetId: string, snapshot: CdpDomSnapshot): void;
    getCachedDomSnapshot(targetId: string): CdpDomSnapshot | undefined;
    clear(): void;
}
