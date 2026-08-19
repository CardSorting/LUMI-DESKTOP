/**
 * transcription-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for Speech-to-Text Transcription Subsystem (Phase 124 / ADR-100 / Target #57).
 */
import type { BroccoliTranscriptionSubstrate } from "./broccoli-transcription-substrate.js";
import type { TranscriptionWorkspaceSnapshot } from "../../../core/contracts/transcription.contracts.js";
export declare class TranscriptionSnapshotManager {
    private readonly substrate;
    private readonly snapshotStorage;
    constructor(substrate: BroccoliTranscriptionSubstrate);
    takeSnapshot(snapshotId: string): TranscriptionWorkspaceSnapshot;
    restoreSnapshot(snapshotId: string): boolean;
    deleteSnapshot(snapshotId: string): boolean;
    clearAllSnapshots(): void;
    hasSnapshot(snapshotId: string): boolean;
    getSnapshotCount(): number;
}
