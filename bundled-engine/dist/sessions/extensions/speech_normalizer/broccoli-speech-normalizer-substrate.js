/**
 * broccoli-speech-normalizer-substrate.ts
 *
 * In-memory Broccolidb repository storing custom phonetic pronunciation lexicons,
 * normalization transform history, and aggregate telemetry (Phase 115 / ADR-091 / Target #48).
 */
export class BroccoliSpeechNormalizerSubstrate {
    lexicon = new Map();
    totalNormalizations = 0;
    totalCharsProcessed = 0;
    totalBlocksStripped = 0;
    // Lexicon Management
    registerLexiconEntry(entry) {
        this.lexicon.set(entry.term.toLowerCase(), entry);
    }
    getLexiconEntry(term) {
        return this.lexicon.get(term.toLowerCase());
    }
    hasLexiconEntry(term) {
        return this.lexicon.has(term.toLowerCase());
    }
    listLexiconEntries() {
        return Array.from(this.lexicon.values());
    }
    removeLexiconEntry(term) {
        return this.lexicon.delete(term.toLowerCase());
    }
    // Telemetry & Metrics
    recordNormalization(charsProcessed, blocksStripped) {
        this.totalNormalizations++;
        this.totalCharsProcessed += charsProcessed;
        this.totalBlocksStripped += blocksStripped;
    }
    getMetrics() {
        return {
            totalNormalizations: this.totalNormalizations,
            totalCharsProcessed: this.totalCharsProcessed,
            totalBlocksStripped: this.totalBlocksStripped,
            lexiconRuleCount: this.lexicon.size,
        };
    }
    // Snapshot & Rollback
    createSnapshot(snapshotId) {
        return {
            snapshotId,
            timestamp: Date.now(),
            lexicon: Array.from(this.lexicon.values()),
            metrics: {
                totalNormalizations: this.totalNormalizations,
                totalCharsProcessed: this.totalCharsProcessed,
                totalBlocksStripped: this.totalBlocksStripped,
            },
        };
    }
    restoreSnapshot(snapshot) {
        this.lexicon.clear();
        for (const entry of snapshot.lexicon) {
            this.lexicon.set(entry.term.toLowerCase(), entry);
        }
        this.totalNormalizations = snapshot.metrics.totalNormalizations;
        this.totalCharsProcessed = snapshot.metrics.totalCharsProcessed;
        this.totalBlocksStripped = snapshot.metrics.totalBlocksStripped;
    }
    clear() {
        this.lexicon.clear();
        this.totalNormalizations = 0;
        this.totalCharsProcessed = 0;
        this.totalBlocksStripped = 0;
    }
}
