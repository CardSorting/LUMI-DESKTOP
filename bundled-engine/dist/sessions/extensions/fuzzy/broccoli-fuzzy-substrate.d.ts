/**
 * broccoli-fuzzy-substrate.ts
 *
 * In-memory Broccolidb repository for fuzzy match executions, strategy frequency analytics,
 * custom Unicode mappings, similarity thresholds, and indentation preservation configs (Phase 103 / ADR-057).
 */
import type { FuzzyExecutionRecord, FuzzyStrategyName, FuzzyWorkspaceSnapshot } from "../../../core/contracts/fuzzy-matcher.contracts.js";
export declare class BroccoliFuzzySubstrate {
    private history;
    private strategyUsageCounts;
    private customUnicodeMap;
    private similarityThreshold;
    private preserveIndentation;
    private normalizeLineEndings;
    private enabledStrategies;
    private preserveUnicodeForUnchanged;
    private totalReplacements;
    constructor();
    recordExecution(record: FuzzyExecutionRecord): void;
    getHistory(): readonly FuzzyExecutionRecord[];
    clearHistory(): void;
    getStrategyUsageCounts(): Record<string, number>;
    setCustomUnicodeMapping(char: string, replacement: string): void;
    getUnicodeMap(): Record<string, string>;
    setSimilarityThreshold(threshold: number): void;
    getSimilarityThreshold(): number;
    setPreserveIndentation(enabled: boolean): void;
    getPreserveIndentation(): boolean;
    setNormalizeLineEndings(enabled: boolean): void;
    getNormalizeLineEndings(): boolean;
    setPreserveUnicodeForUnchanged(enabled: boolean): void;
    getPreserveUnicodeForUnchanged(): boolean;
    setEnabledStrategies(strategies: readonly FuzzyStrategyName[]): void;
    getEnabledStrategies(): readonly FuzzyStrategyName[];
    getTotalReplacements(): number;
    toSnapshot(): FuzzyWorkspaceSnapshot;
    restoreSnapshot(snapshot: FuzzyWorkspaceSnapshot): void;
}
