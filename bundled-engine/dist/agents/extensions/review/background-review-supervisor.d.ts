/**
 * background-review-supervisor.ts
 *
 * Master supervisor coordinating background turn reviews, self-improvement evaluation,
 * candidate knowledge promotion, session insights, and topic title synthesis (Phase 96 / ADR-048).
 */
import type { SessionInsightsBreakdown, SessionTitleSuggestion, TurnReviewDigest, TurnReviewResult } from "../../../core/contracts/background-review.contracts.js";
import { DeterministicReviewEvaluator } from "../../../tooling/extensions/review/deterministic-review-evaluator.js";
import { BroccoliReviewSubstrate } from "../../../sessions/extensions/review/broccoli-review-substrate.js";
export declare class BackgroundReviewSupervisor {
    private evaluator;
    private substrate;
    constructor(evaluator: DeterministicReviewEvaluator, substrate: BroccoliReviewSubstrate);
    /**
     * Evaluates a completed conversation turn and saves the review result to the substrate.
     */
    evaluateTurn(turnIndex: number, userMessage: string, assistantResponse: string, toolNames: readonly string[], hasError?: boolean): TurnReviewResult;
    /**
     * Computes and persists structured session insights.
     */
    generateSessionInsights(sessionId: string, digests: readonly TurnReviewDigest[], inputTokens: number, outputTokens: number): SessionInsightsBreakdown;
    /**
     * Generates and stores a session title suggestion.
     */
    suggestTitle(firstUserMessage: string, toolsUsed: readonly string[]): SessionTitleSuggestion;
    /**
     * Retrieves all completed turn reviews.
     */
    getReviews(): readonly TurnReviewResult[];
    /**
     * Retrieves the latest computed session insights.
     */
    getLatestInsights(): SessionInsightsBreakdown | undefined;
    /**
     * Retrieves the current session title.
     */
    getCurrentTitle(): string | undefined;
    auditHealth(): import("../../../core/contracts/background-review.contracts.js").BackgroundReviewHealthAuditReport;
    getMetrics(): import("../../../core/contracts/background-review.contracts.js").BackgroundReviewMetricsReport;
    getGroupedReviews(groupBy?: any, sortBy?: any, direction?: any): readonly import("../../../core/contracts/background-review.contracts.js").BackgroundReviewGroupedLane[];
    queryDsl(query: any): readonly TurnReviewResult[];
    bulkPurge(reviewIds: readonly string[]): import("../../../core/contracts/background-review.contracts.js").BackgroundReviewBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
    getTriggerPolicy(): import("../../../core/contracts/background-review.contracts.js").ReviewTriggerPolicy;
    setTriggerPolicy(policy: any): void;
    getAllFacts(): readonly import("../../../core/contracts/background-review.contracts.js").CandidateFactItem[];
    getAllSkills(): readonly import("../../../core/contracts/background-review.contracts.js").CandidateSkillItem[];
    getSubstrate(): BroccoliReviewSubstrate;
}
