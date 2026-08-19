/**
 * stream-diag-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for Stream Diagnostics Subsystem (Phase 130 / ADR-106 / Target #63).
 */
import type { BroccoliStreamDiagSubstrate } from "./broccoli-stream-diag-substrate.js";
import type { StreamDiagWorkspaceSnapshot } from "../../../core/contracts/stream-diag.contracts.js";
export declare class StreamDiagSnapshotManager {
    private readonly substrate;
    private readonly snapshotStorage;
    constructor(substrate: BroccoliStreamDiagSubstrate);
    takeSnapshot(snapshotId: string): StreamDiagWorkspaceSnapshot;
    restoreSnapshot(snapshotId: string): boolean;
    deleteSnapshot(snapshotId: string): boolean;
    clearAllSnapshots(): void;
    hasSnapshot(snapshotId: string): boolean;
    getSnapshotCount(): number;
}
