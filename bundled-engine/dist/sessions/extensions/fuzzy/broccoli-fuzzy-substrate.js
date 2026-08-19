/**
 * broccoli-fuzzy-substrate.ts
 *
 * In-memory Broccolidb repository for fuzzy match executions, strategy frequency analytics,
 * custom Unicode mappings, similarity thresholds, and indentation preservation configs (Phase 103 / ADR-057).
 */
import { ALL_STRATEGIES, DEFAULT_UNICODE_MAP } from "../../../tooling/extensions/fuzzy/deterministic-fuzzy-matcher.js";
export class BroccoliFuzzySubstrate {
    history;
    strategyUsageCounts;
    customUnicodeMap;
    similarityThreshold;
    preserveIndentation;
    normalizeLineEndings;
    enabledStrategies;
    preserveUnicodeForUnchanged;
    totalReplacements;
    constructor() {
        this.history = [];
        this.strategyUsageCounts = new Map();
        this.customUnicodeMap = new Map();
        for (const [k, v] of Object.entries(DEFAULT_UNICODE_MAP)) {
            this.customUnicodeMap.set(k, v);
        }
        this.similarityThreshold = 0.5;
        this.preserveIndentation = true;
        this.normalizeLineEndings = true;
        this.preserveUnicodeForUnchanged = true;
        this.enabledStrategies = new Set(ALL_STRATEGIES);
        this.totalReplacements = 0;
    }
    recordExecution(record) {
        this.history.push(record);
        this.totalReplacements += record.matchCount;
        const current = this.strategyUsageCounts.get(record.strategyUsed) || 0;
        this.strategyUsageCounts.set(record.strategyUsed, current + record.matchCount);
    }
    getHistory() {
        return this.history;
    }
    clearHistory() {
        this.history = [];
    }
    getStrategyUsageCounts() {
        const out = {};
        for (const [k, v] of this.strategyUsageCounts.entries()) {
            out[k] = v;
        }
        return out;
    }
    setCustomUnicodeMapping(char, replacement) {
        this.customUnicodeMap.set(char, replacement);
    }
    getUnicodeMap() {
        const out = {};
        for (const [k, v] of this.customUnicodeMap.entries()) {
            out[k] = v;
        }
        return out;
    }
    setSimilarityThreshold(threshold) {
        this.similarityThreshold = Math.max(0.1, Math.min(1.0, threshold));
    }
    getSimilarityThreshold() {
        return this.similarityThreshold;
    }
    setPreserveIndentation(enabled) {
        this.preserveIndentation = enabled;
    }
    getPreserveIndentation() {
        return this.preserveIndentation;
    }
    setNormalizeLineEndings(enabled) {
        this.normalizeLineEndings = enabled;
    }
    getNormalizeLineEndings() {
        return this.normalizeLineEndings;
    }
    setPreserveUnicodeForUnchanged(enabled) {
        this.preserveUnicodeForUnchanged = enabled;
    }
    getPreserveUnicodeForUnchanged() {
        return this.preserveUnicodeForUnchanged;
    }
    setEnabledStrategies(strategies) {
        this.enabledStrategies = new Set(strategies);
    }
    getEnabledStrategies() {
        return ALL_STRATEGIES.filter((s) => this.enabledStrategies.has(s));
    }
    getTotalReplacements() {
        return this.totalReplacements;
    }
    toSnapshot() {
        return {
            executionHistory: [...this.history],
            totalFuzzyReplacements: this.totalReplacements,
            strategyUsageCounts: this.getStrategyUsageCounts(),
            customUnicodeMap: this.getUnicodeMap(),
            similarityThreshold: this.similarityThreshold,
            preserveIndentation: this.preserveIndentation,
            normalizeLineEndings: this.normalizeLineEndings,
            preserveUnicodeForUnchanged: this.preserveUnicodeForUnchanged,
            enabledStrategies: this.getEnabledStrategies(),
        };
    }
    restoreSnapshot(snapshot) {
        this.history = [...snapshot.executionHistory];
        this.totalReplacements = snapshot.totalFuzzyReplacements;
        this.similarityThreshold = snapshot.similarityThreshold;
        this.preserveIndentation = snapshot.preserveIndentation ?? true;
        this.normalizeLineEndings = snapshot.normalizeLineEndings ?? true;
        this.preserveUnicodeForUnchanged = snapshot.preserveUnicodeForUnchanged ?? true;
        this.enabledStrategies = new Set(snapshot.enabledStrategies ?? ALL_STRATEGIES);
        this.strategyUsageCounts.clear();
        for (const [k, v] of Object.entries(snapshot.strategyUsageCounts)) {
            this.strategyUsageCounts.set(k, v);
        }
        this.customUnicodeMap.clear();
        for (const [k, v] of Object.entries(snapshot.customUnicodeMap)) {
            this.customUnicodeMap.set(k, v);
        }
    }
}
