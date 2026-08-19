import type { CronStateSnapshot, ICronSnapshotManager } from "../../../core/contracts/cron.contracts.js";
import { BroccoliCronSubstrate } from "./broccoli-cron-substrate.js";
/**
 * CronSnapshotManager.
 * Absorbed under ADR-016 (AKD-DSO Osmosis Paradigm).
 *
 * Captures frame-level snapshots of the cron state and provides instant O(1)
 * rollback restoring all job manifests and execution histories.
 */
export declare class CronSnapshotManager implements ICronSnapshotManager {
    private readonly substrate;
    private readonly snapshotHistory;
    private readonly maxSnapshotRetention;
    constructor(substrate: BroccoliCronSubstrate);
    createSnapshot(snapshotTick: number): CronStateSnapshot;
    restoreSnapshot(snapshot: CronStateSnapshot): void;
    getRecentSnapshots(): readonly CronStateSnapshot[];
}
