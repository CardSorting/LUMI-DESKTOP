/**
 * evidence-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback (< 0.05 ms SLA)
 * for Verification Evidence Subsystem (Phase 92 / ADR-044 / Target #73).
 */
import type { VerificationEvidenceWorkspaceSnapshot } from "../../../core/contracts/verification-evidence.contracts.js";
import type { BroccoliEvidenceSubstrate } from "./broccoli-evidence-substrate.js";
export declare class EvidenceSnapshotManager {
    private readonly substrate;
    private readonly frameSnapshots;
    private readonly namedSnapshots;
    private static readonly MAX_SNAPSHOTS;
    constructor(substrate: BroccoliEvidenceSubstrate);
    captureSnapshot(frameIndex: number): VerificationEvidenceWorkspaceSnapshot;
    captureFrame(frameIndex: number): void;
    restoreFrameSnapshot(frameIndex: number): {
        success: boolean;
        durationMs: number;
        error?: string;
    };
    rewindToFrame(frameIndex: number): boolean;
    takeSnapshot(name: string): VerificationEvidenceWorkspaceSnapshot;
    restoreSnapshot(name: string): boolean;
    getSnapshot(frameIndex: number): VerificationEvidenceWorkspaceSnapshot | undefined;
    clear(): void;
}
