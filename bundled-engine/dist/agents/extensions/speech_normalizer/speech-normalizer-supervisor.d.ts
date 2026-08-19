/**
 * speech-normalizer-supervisor.ts
 *
 * Master supervisor coordinating text normalization, non-spoken stripping, custom phonetic
 * lexicons, and aggregate speech metrics (Phase 115 / ADR-091 / Target #48).
 */
import type { BroccoliSpeechNormalizerSubstrate } from "../../../sessions/extensions/speech_normalizer/broccoli-speech-normalizer-substrate.js";
import type { DeterministicSpeechTextNormalizer } from "./deterministic-speech-text-normalizer.js";
import type { SpeechNormalizationOptions, SpeechNormalizationResult, SpeechLexiconEntry } from "../../../core/contracts/speech-normalizer.contracts.js";
export declare class SpeechNormalizerSupervisor {
    private readonly substrate;
    private readonly normalizer;
    constructor(substrate: BroccoliSpeechNormalizerSubstrate, normalizer: DeterministicSpeechTextNormalizer);
    /**
     * Normalize input text into a spoken script for TTS synthesis.
     */
    normalizeText(text: string, options?: SpeechNormalizationOptions): SpeechNormalizationResult;
    /**
     * Strip non-spoken blocks (<think> and file-mutation verifiers).
     */
    stripNonspoken(text: string): {
        text: string;
        strippedCount: number;
    };
    /**
     * Expand symbols and units into phonetic text.
     */
    expandSymbols(text: string): {
        text: string;
        expandedCount: number;
    };
    /**
     * Register a custom phonetic lexicon entry.
     */
    registerLexiconEntry(entry: SpeechLexiconEntry): void;
    listLexiconEntries(): readonly SpeechLexiconEntry[];
    removeLexiconEntry(term: string): boolean;
    getMetrics(): {
        totalNormalizations: number;
        totalCharsProcessed: number;
        totalBlocksStripped: number;
        lexiconRuleCount: number;
    };
    clear(): void;
}
