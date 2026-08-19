import type { EnvironmentStateSnapshot, ExecutionBackendType, IBroccoliEnvironmentSubstrate, IEnvironmentSnapshotManager } from "../../../core/contracts/environment.contracts.js";
/**
 * Deterministic Environment State Snapshot Manager.
 *
 * Implements frame-perfect binary snapshotting and O(1) state restoration for
 * the execution environment sessions and working directory tracking.
 */
export declare class EnvironmentSnapshotManager implements IEnvironmentSnapshotManager {
    private readonly substrate;
    private defaultBackend;
    constructor(substrate: IBroccoliEnvironmentSubstrate, defaultBackend?: ExecutionBackendType);
    createSnapshot(tick: number): EnvironmentStateSnapshot;
    restoreSnapshot(snapshot: EnvironmentStateSnapshot): void;
}
