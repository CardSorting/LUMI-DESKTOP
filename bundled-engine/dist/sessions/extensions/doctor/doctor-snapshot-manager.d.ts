/**
 * doctor-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback (< 0.05 ms SLA)
 * for Diagnostic Doctor Subsystem (Phase 97 / ADR-049 / Target #68).
 */
import type { DoctorWorkspaceSnapshot } from "../../../core/contracts/diagnostic-doctor.contracts.js";
import type { BroccoliDoctorSubstrate } from "./broccoli-doctor-substrate.js";
export declare class DoctorSnapshotManager {
    private readonly substrate;
    private readonly frameSnapshots;
    private readonly namedSnapshots;
    private static readonly MAX_SNAPSHOTS;
    constructor(substrate: BroccoliDoctorSubstrate);
    captureSnapshot(frameIndex: number): DoctorWorkspaceSnapshot;
    captureFrame(frameIndex: number): void;
    restoreFrameSnapshot(frameIndex: number): {
        success: boolean;
        durationMs: number;
        error?: string;
    };
    rewindToFrame(frameIndex: number): boolean;
    takeSnapshot(name: string): DoctorWorkspaceSnapshot;
    restoreSnapshot(name: string): boolean;
    getSnapshot(frameIndex: number): DoctorWorkspaceSnapshot | undefined;
    clear(): void;
}
