/**
 * deterministic-speech-text-normalizer.ts
 *
 * High-speed deterministic text normalization pipeline for Text-to-Speech (TTS) synthesis.
 * Strips reasoning blocks (<think>), file-mutation footers, Markdown syntax, expands symbols/units/currencies,
 * folds headings into spoken lead-ins, and flattens newlines for single-line audio backends
 * (Phase 115 / ADR-091 / Target #48).
 */
import type { SpeechNormalizationOptions, SpeechNormalizationResult } from "../../../core/contracts/speech-normalizer.contracts.js";
export declare class DeterministicSpeechTextNormalizer {
    private static readonly HEAD_SENTINEL;
    private static readonly MD_CODE_BLOCK_RE;
    private static readonly MD_LINK_RE;
    private static readonly MD_IMAGE_RE;
    private static readonly MD_INLINE_CODE_RE;
    private static readonly MD_BOLD_RE;
    private static readonly MD_UNDERSCORE_BOLD_RE;
    private static readonly MD_ITALIC_RE;
    private static readonly MD_UNDERSCORE_ITALIC_RE;
    private static readonly MD_STRIKE_RE;
    private static readonly MD_HEADING_LINE_RE;
    private static readonly MD_BLOCKQUOTE_RE;
    private static readonly MD_LIST_ITEM_RE;
    private static readonly MD_HR_RE;
    private static readonly MD_TABLE_PIPE_RE;
    private static readonly URL_RE;
    private static readonly THINK_BLOCK_RE;
    private static readonly THINK_BLOCK_OPEN_RE;
    private static readonly VERIFIER_FOOTER_RE;
    private static readonly EMOJI_RE;
    private static readonly VARIATION_SELECTOR_RE;
    /**
     * Strip non-spoken blocks: <think> reasoning blocks and file-mutation verifier footers.
     */
    stripNonspokenBlocks(text: string): {
        text: string;
        strippedCount: number;
    };
    /**
     * Strip Markdown formatting while preserving speakable words.
     */
    stripMarkdown(text: string): string;
    /**
     * Expand symbols, temperatures, currencies, units, and rates into phonetic words.
     */
    normalizeSymbols(text: string, customLexicon?: Readonly<Record<string, string>>): {
        text: string;
        expandedCount: number;
    };
    /**
     * Smooth whitespace and fold former headings into spoken lead-ins.
     */
    smoothWhitespace(text: string): string;
    /**
     * Collapse newlines into single-line payload for newline-sensitive backends.
     */
    flattenNewlines(text: string): string;
    /**
     * Complete deterministic speech normalization pipeline.
     */
    prepareSpokenText(text: string, options?: SpeechNormalizationOptions): SpeechNormalizationResult;
}
