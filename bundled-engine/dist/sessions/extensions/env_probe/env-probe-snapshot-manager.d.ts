/**
 * env-probe-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for Toolchain Environment Probe Subsystem (Phase 134 / ADR-110 / Target #67).
 */
import type { BroccoliEnvProbeSubstrate } from "./broccoli-env-probe-substrate.js";
import type { EnvProbeWorkspaceSnapshot } from "../../../core/contracts/env-probe.contracts.js";
export declare class EnvProbeSnapshotManager {
    private readonly substrate;
    private readonly snapshotStorage;
    constructor(substrate: BroccoliEnvProbeSubstrate);
    takeSnapshot(snapshotId: string): EnvProbeWorkspaceSnapshot;
    restoreSnapshot(snapshotId: string): boolean;
    deleteSnapshot(snapshotId: string): boolean;
    clearAllSnapshots(): void;
    hasSnapshot(snapshotId: string): boolean;
    getSnapshotCount(): number;
}
