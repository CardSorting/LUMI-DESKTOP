import type { CdpBrowserStateSnapshot, IBrowserSnapshotManager, IBroccoliBrowserSubstrate } from "../../../core/contracts/cdp.contracts.js";
/**
 * Frame-perfect binary snapshot and rollback manager for browser state.
 */
export declare class BrowserSnapshotManager implements IBrowserSnapshotManager {
    private substrate;
    constructor(substrate: IBroccoliBrowserSubstrate);
    setSubstrate(substrate: IBroccoliBrowserSubstrate): void;
    createSnapshot(tick: number): CdpBrowserStateSnapshot;
    restoreSnapshot(snapshot: CdpBrowserStateSnapshot): void;
}
