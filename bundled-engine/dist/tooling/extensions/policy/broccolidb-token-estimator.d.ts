/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 155: Zero-Dependency Broccoli Token Estimator
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/agent-context/TokenService.ts).
 * Adaptive character-ratio token estimation heuristics (estimateTokens, roughTokenCountEstimation),
 * token budget overflow checking, and message token calculations. Zero external npm dependencies.
 */
export interface TokenEstimationReport {
    estimatedTokens: number;
    totalLength: number;
    bytesPerToken: number;
    exceedsBudget: boolean;
    budgetLimit: number;
}
export declare class BroccoliTokenEstimator {
    /**
     * Fast rough token count estimation based on character length ratio.
     */
    static roughTokenCountEstimation(content: string, bytesPerToken?: number): number;
    /**
     * Estimates token usage for an array of structured text contents.
     */
    estimateMessages(contents: string[]): number;
    /**
     * Evaluates text token count against a defined context budget limit.
     */
    evaluateBudget(content: string, budgetLimit?: number, bytesPerToken?: number): TokenEstimationReport;
}
