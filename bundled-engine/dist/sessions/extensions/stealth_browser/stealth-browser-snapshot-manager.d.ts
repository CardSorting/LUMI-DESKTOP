/**
 * stealth-browser-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for Camoufox Stealth Browser Subsystem (Phase 111 / ADR-087 / Target #44).
 */
import type { BroccoliStealthBrowserSubstrate } from "./broccoli-stealth-browser-substrate.js";
import type { StealthBrowserWorkspaceSnapshot } from "../../../core/contracts/stealth-browser.contracts.js";
export declare class StealthBrowserSnapshotManager {
    private readonly substrate;
    private readonly snapshotStorage;
    constructor(substrate: BroccoliStealthBrowserSubstrate);
    takeSnapshot(snapshotId: string): StealthBrowserWorkspaceSnapshot;
    restoreSnapshot(snapshotId: string): boolean;
    deleteSnapshot(snapshotId: string): boolean;
    clearAllSnapshots(): void;
    hasSnapshot(snapshotId: string): boolean;
    getSnapshotCount(): number;
}
