/**
 * speech-normalizer-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for Speech Text Normalizer and Pronunciation Lexicon Subsystem (Phase 115 / ADR-091 / Target #48).
 */
import type { BroccoliSpeechNormalizerSubstrate } from "./broccoli-speech-normalizer-substrate.js";
import type { SpeechWorkspaceSnapshot } from "../../../core/contracts/speech-normalizer.contracts.js";
export declare class SpeechNormalizerSnapshotManager {
    private readonly substrate;
    private readonly snapshotStorage;
    constructor(substrate: BroccoliSpeechNormalizerSubstrate);
    takeSnapshot(snapshotId: string): SpeechWorkspaceSnapshot;
    restoreSnapshot(snapshotId: string): boolean;
    deleteSnapshot(snapshotId: string): boolean;
    clearAllSnapshots(): void;
    hasSnapshot(snapshotId: string): boolean;
    getSnapshotCount(): number;
}
