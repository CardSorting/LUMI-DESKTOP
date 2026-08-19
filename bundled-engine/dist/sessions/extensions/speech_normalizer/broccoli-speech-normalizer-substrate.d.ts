/**
 * broccoli-speech-normalizer-substrate.ts
 *
 * In-memory Broccolidb repository storing custom phonetic pronunciation lexicons,
 * normalization transform history, and aggregate telemetry (Phase 115 / ADR-091 / Target #48).
 */
import type { SpeechLexiconEntry, SpeechWorkspaceSnapshot } from "../../../core/contracts/speech-normalizer.contracts.js";
export declare class BroccoliSpeechNormalizerSubstrate {
    private readonly lexicon;
    private totalNormalizations;
    private totalCharsProcessed;
    private totalBlocksStripped;
    registerLexiconEntry(entry: SpeechLexiconEntry): void;
    getLexiconEntry(term: string): SpeechLexiconEntry | undefined;
    hasLexiconEntry(term: string): boolean;
    listLexiconEntries(): readonly SpeechLexiconEntry[];
    removeLexiconEntry(term: string): boolean;
    recordNormalization(charsProcessed: number, blocksStripped: number): void;
    getMetrics(): {
        totalNormalizations: number;
        totalCharsProcessed: number;
        totalBlocksStripped: number;
        lexiconRuleCount: number;
    };
    createSnapshot(snapshotId: string): SpeechWorkspaceSnapshot;
    restoreSnapshot(snapshot: SpeechWorkspaceSnapshot): void;
    clear(): void;
}
