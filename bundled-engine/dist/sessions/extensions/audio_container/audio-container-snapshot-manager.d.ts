/**
 * audio-container-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for Audio Container and Cache Subsystem (Phase 114 / ADR-090 / Target #47).
 */
import type { BroccoliAudioContainerSubstrate } from "./broccoli-audio-container-substrate.js";
import type { AudioWorkspaceSnapshot } from "../../../core/contracts/audio-container.contracts.js";
export declare class AudioContainerSnapshotManager {
    private readonly substrate;
    private readonly snapshotStorage;
    constructor(substrate: BroccoliAudioContainerSubstrate);
    takeSnapshot(snapshotId: string): AudioWorkspaceSnapshot;
    restoreSnapshot(snapshotId: string): boolean;
    deleteSnapshot(snapshotId: string): boolean;
    clearAllSnapshots(): void;
    hasSnapshot(snapshotId: string): boolean;
    getSnapshotCount(): number;
}
