/**
 * daemon-snapshot-manager.ts
 *
 * Frame-perfect snapshot manager for the Daemon Process Subsystem (Phase 100 / ADR-130).
 * Ensures O(1) rollback guarantees (<0.05ms p95) under the AKD-DSO Monolith architecture.
 */
import type { DaemonSubstrateSnapshot } from "../../../core/contracts/daemon.contracts.js";
import { BroccoliDaemonSubstrate } from "./broccoli-daemon-substrate.js";
export declare class DaemonSnapshotManager {
    private readonly substrate;
    private readonly frames;
    constructor(substrate: BroccoliDaemonSubstrate);
    captureFrame(frameId: number): void;
    createSnapshot(frameId?: number): DaemonSubstrateSnapshot;
    rewindToFrame(frameId: number): boolean;
    restoreSnapshot(snapshotOrFrameId: DaemonSubstrateSnapshot | number): boolean;
    pruneFramesBefore(frameId: number): void;
    hasFrame(frameId: number): boolean;
    clear(): void;
}
