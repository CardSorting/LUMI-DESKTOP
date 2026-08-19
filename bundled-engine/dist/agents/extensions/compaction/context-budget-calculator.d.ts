export interface ContextBudgetInfo {
    maxTokens: number;
    reservedOutputTokens: number;
    safetyMarginTokens: number;
    availableInputTokens: number;
    compactionTriggerTokens: number;
    targetInputTokens: number;
}
export interface ContextBudgetOptions {
    /** Authoritative model-catalog value. Falls back to name-based compatibility defaults. */
    contextWindowTokens?: number;
    safetyMarginTokens?: number;
    compactAtRatio?: number;
    targetRatio?: number;
}
/**
 * ContextBudgetCalculator.
 * Absorbed in Pass 58 (ADR-033 / ADR-012).
 *
 * Calculates available context window token budgets dynamically.
 */
export declare class ContextBudgetCalculator {
    private readonly defaultMaxTokens;
    constructor(defaultMaxTokens?: number);
    calculateBudget(modelName: string, maxOutputTokens?: number, options?: ContextBudgetOptions): ContextBudgetInfo;
    private clampRatio;
}
