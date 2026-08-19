/**
 * Frame-Perfect Snapshot Manager for Native Nous Portal Subsystem
 * Subsystem: Target #73 / ADR-116
 */
import type { NousPortalStateSnapshot } from "../../../core/contracts/nous-portal.contracts.js";
import { BroccoliNousPortalSubstrate } from "./broccoli-nous-portal-substrate.js";
export declare class NousPortalSnapshotManager {
    private readonly substrate;
    private readonly snapshots;
    constructor(substrate: BroccoliNousPortalSubstrate);
    createSnapshot(snapshotId: string): NousPortalStateSnapshot;
    restoreSnapshot(snapshotId: string): boolean;
    hasSnapshot(snapshotId: string): boolean;
    deleteSnapshot(snapshotId: string): boolean;
    clear(): void;
}
