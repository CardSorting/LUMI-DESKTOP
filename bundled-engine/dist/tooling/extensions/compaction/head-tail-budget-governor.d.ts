import type { CompressionPolicy, IHeadTailBudgetGovernor, TokenWindowBudget } from "../../../core/contracts/compression.contracts.js";
/**
 * Head-Tail Mathematical Budget Governor.
 *
 * Implements mathematical context window partitioning to protect foundational
 * system prompt anchors (head) and immediate conversational focus (tail),
 * while targeting older middle turns for deterministic compaction.
 */
export declare class HeadTailBudgetGovernor implements IHeadTailBudgetGovernor {
    private readonly defaultMaxLimit;
    private readonly policy;
    constructor(defaultMaxLimit?: number, policy?: CompressionPolicy);
    calculateBudget(totalTokens: number, maxLimit?: number): TokenWindowBudget;
    shouldCompress(currentTokens: number, budget: TokenWindowBudget): boolean;
    partitionTurns<T>(turns: readonly T[], headCount?: number, tailCount?: number): {
        head: readonly T[];
        middle: readonly T[];
        tail: readonly T[];
    };
}
