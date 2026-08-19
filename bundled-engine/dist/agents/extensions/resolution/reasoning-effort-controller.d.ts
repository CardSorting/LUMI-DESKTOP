export type ReasoningEffortLevel = "low" | "medium" | "high" | "max";
export interface ReasoningEffortConfig {
    level: ReasoningEffortLevel;
    maxThinkingTokens?: number;
}
/**
 * ReasoningEffortController.
 * Absorbed from packages/catalog/src/effort.ts (Pass 31 / ADR-012).
 *
 * Configures reasoning effort levels and calculates thinking budget tokens.
 */
export declare class ReasoningEffortController {
    private currentLevel;
    setEffortLevel(level: ReasoningEffortLevel): void;
    getEffortLevel(): ReasoningEffortLevel;
    calculateThinkingBudget(maxContextTokens: number): number;
}
