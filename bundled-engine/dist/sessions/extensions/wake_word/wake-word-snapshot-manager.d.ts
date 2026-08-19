/**
 * wake-word-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for Wake-Word Acoustic Subsystem (Phase 121 / ADR-097 / Target #54).
 */
import type { BroccoliWakeWordSubstrate } from "./broccoli-wake-word-substrate.js";
import type { WakeWordWorkspaceSnapshot } from "../../../core/contracts/wake-word.contracts.js";
export declare class WakeWordSnapshotManager {
    private readonly substrate;
    private readonly snapshotStorage;
    constructor(substrate: BroccoliWakeWordSubstrate);
    takeSnapshot(snapshotId: string): WakeWordWorkspaceSnapshot;
    restoreSnapshot(snapshotId: string): boolean;
    deleteSnapshot(snapshotId: string): boolean;
    clearAllSnapshots(): void;
    hasSnapshot(snapshotId: string): boolean;
    getSnapshotCount(): number;
}
