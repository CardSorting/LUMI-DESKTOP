/**
 * Frame-perfect binary snapshot and rollback manager for browser state.
 */
export class BrowserSnapshotManager {
    substrate;
    constructor(substrate) {
        this.substrate = substrate;
    }
    setSubstrate(substrate) {
        this.substrate = substrate;
    }
    createSnapshot(tick) {
        const targets = this.substrate.listTargets();
        const activeTarget = this.substrate.getActiveTarget();
        const pendingDialogs = this.substrate.getPendingDialogs();
        const dialogHistory = this.substrate.getDialogHistory();
        const consoleLogs = this.substrate.listConsoleMessages();
        const networkReqs = this.substrate.listNetworkRequests();
        return {
            targets: targets.map((t) => ({ ...t })),
            activeTargetId: activeTarget?.targetId,
            pendingDialogs: pendingDialogs.map((d) => ({ ...d })),
            dialogHistory: dialogHistory.map((d) => ({ ...d })),
            consoleLogCount: consoleLogs.length,
            networkRequestCount: networkReqs.length,
            snapshotTick: tick,
        };
    }
    restoreSnapshot(snapshot) {
        this.substrate.clear();
        for (const target of snapshot.targets) {
            this.substrate.addTarget(target);
        }
        if (snapshot.activeTargetId) {
            this.substrate.setActiveTarget(snapshot.activeTargetId);
        }
        for (const dialog of snapshot.pendingDialogs) {
            this.substrate.addDialog(dialog);
        }
        for (const dialog of snapshot.dialogHistory) {
            // Re-populate history
            this.substrate.addDialog(dialog);
            this.substrate.updateDialog(dialog.id, dialog.status, dialog.responseText);
        }
    }
}
