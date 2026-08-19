/**
 * deterministic-review-evaluator.ts
 *
 * Deterministic in-memory evaluator for turn reviews, candidate knowledge extraction,
 * session insights breakdown, and topic title synthesis (Phase 96 / ADR-048).
 */
import type { CandidateFactItem, CandidateSkillItem, SessionInsightsBreakdown, SessionTitleSuggestion, TurnReviewDigest, TurnReviewResult } from "../../../core/contracts/background-review.contracts.js";
export declare class DeterministicReviewEvaluator {
    /**
     * Generates a compact structured turn digest from raw turn messages and tool names.
     */
    generateTurnDigest(turnIndex: number, userMessage: string, assistantResponse: string, toolNames: readonly string[], hasError?: boolean): TurnReviewDigest;
    /**
     * Extracts candidate memory facts and skills from a turn digest.
     */
    extractCandidateKnowledge(digest: TurnReviewDigest): {
        facts: CandidateFactItem[];
        skills: CandidateSkillItem[];
    };
    /**
     * Evaluates a turn and produces a complete TurnReviewResult.
     */
    evaluateTurn(turnIndex: number, userMessage: string, assistantResponse: string, toolNames: readonly string[], hasError?: boolean): TurnReviewResult;
    /**
     * Computes comprehensive session insights from historical turn digests and token metrics.
     */
    generateSessionInsights(sessionId: string, digests: readonly TurnReviewDigest[], inputTokens: number, outputTokens: number, microCentsPerThousandTokens?: number): SessionInsightsBreakdown;
    /**
     * Suggests a clean 3-6 word topic title from the initial user message.
     */
    suggestSessionTitle(firstUserMessage: string, toolsUsed: readonly string[]): SessionTitleSuggestion;
    formatCandidateFact(fact: CandidateFactItem): string;
    formatCandidateSkill(skill: CandidateSkillItem): string;
    formatReviewSummary(review: TurnReviewResult): string;
}
