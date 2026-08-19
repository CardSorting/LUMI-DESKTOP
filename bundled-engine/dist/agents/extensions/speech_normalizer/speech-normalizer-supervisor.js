/**
 * speech-normalizer-supervisor.ts
 *
 * Master supervisor coordinating text normalization, non-spoken stripping, custom phonetic
 * lexicons, and aggregate speech metrics (Phase 115 / ADR-091 / Target #48).
 */
export class SpeechNormalizerSupervisor {
    substrate;
    normalizer;
    constructor(substrate, normalizer) {
        this.substrate = substrate;
        this.normalizer = normalizer;
    }
    /**
     * Normalize input text into a spoken script for TTS synthesis.
     */
    normalizeText(text, options = {}) {
        // Merge substrate lexicon if customLexicon not explicitly passed
        let mergedLexicon = options.customLexicon;
        const substrateEntries = this.substrate.listLexiconEntries();
        if (substrateEntries.length > 0) {
            const dict = { ...(options.customLexicon ?? {}) };
            for (const entry of substrateEntries) {
                if (!dict[entry.term]) {
                    dict[entry.term] = entry.replacement;
                }
            }
            mergedLexicon = dict;
        }
        const result = this.normalizer.prepareSpokenText(text, {
            ...options,
            customLexicon: mergedLexicon,
        });
        this.substrate.recordNormalization(result.charCountBefore, result.strippedBlockCount);
        return result;
    }
    /**
     * Strip non-spoken blocks (<think> and file-mutation verifiers).
     */
    stripNonspoken(text) {
        return this.normalizer.stripNonspokenBlocks(text);
    }
    /**
     * Expand symbols and units into phonetic text.
     */
    expandSymbols(text) {
        const dict = {};
        for (const entry of this.substrate.listLexiconEntries()) {
            dict[entry.term] = entry.replacement;
        }
        return this.normalizer.normalizeSymbols(text, dict);
    }
    /**
     * Register a custom phonetic lexicon entry.
     */
    registerLexiconEntry(entry) {
        this.substrate.registerLexiconEntry(entry);
    }
    listLexiconEntries() {
        return this.substrate.listLexiconEntries();
    }
    removeLexiconEntry(term) {
        return this.substrate.removeLexiconEntry(term);
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    clear() {
        this.substrate.clear();
    }
}
