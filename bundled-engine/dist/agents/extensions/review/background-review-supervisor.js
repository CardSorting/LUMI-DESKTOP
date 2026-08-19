/**
 * background-review-supervisor.ts
 *
 * Master supervisor coordinating background turn reviews, self-improvement evaluation,
 * candidate knowledge promotion, session insights, and topic title synthesis (Phase 96 / ADR-048).
 */
import { DeterministicReviewEvaluator } from "../../../tooling/extensions/review/deterministic-review-evaluator.js";
import { BroccoliReviewSubstrate } from "../../../sessions/extensions/review/broccoli-review-substrate.js";
export class BackgroundReviewSupervisor {
    evaluator;
    substrate;
    constructor(evaluator, substrate) {
        this.evaluator = evaluator;
        this.substrate = substrate;
    }
    /**
     * Evaluates a completed conversation turn and saves the review result to the substrate.
     */
    evaluateTurn(turnIndex, userMessage, assistantResponse, toolNames, hasError = false) {
        const result = this.evaluator.evaluateTurn(turnIndex, userMessage, assistantResponse, toolNames, hasError);
        this.substrate.recordReview(result);
        return result;
    }
    /**
     * Computes and persists structured session insights.
     */
    generateSessionInsights(sessionId, digests, inputTokens, outputTokens) {
        const insights = this.evaluator.generateSessionInsights(sessionId, digests, inputTokens, outputTokens);
        this.substrate.setLatestInsights(insights);
        return insights;
    }
    /**
     * Generates and stores a session title suggestion.
     */
    suggestTitle(firstUserMessage, toolsUsed) {
        const suggestion = this.evaluator.suggestSessionTitle(firstUserMessage, toolsUsed);
        this.substrate.setTitle(suggestion.title);
        return suggestion;
    }
    /**
     * Retrieves all completed turn reviews.
     */
    getReviews() {
        return this.substrate.getReviews();
    }
    /**
     * Retrieves the latest computed session insights.
     */
    getLatestInsights() {
        return this.substrate.getLatestInsights();
    }
    /**
     * Retrieves the current session title.
     */
    getCurrentTitle() {
        return this.substrate.getTitle();
    }
    auditHealth() {
        return this.substrate.auditHealth();
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    getGroupedReviews(groupBy, sortBy, direction) {
        return this.substrate.getGroupedReviews(groupBy, sortBy, direction);
    }
    queryDsl(query) {
        return this.substrate.queryReviewsDsl(query);
    }
    bulkPurge(reviewIds) {
        return this.substrate.bulkPurgeReviews(reviewIds);
    }
    undo() {
        return this.substrate.undo();
    }
    redo() {
        return this.substrate.redo();
    }
    exportHtml() {
        return this.substrate.exportInteractiveHtmlView();
    }
    exportMarkdown() {
        return this.substrate.exportMarkdownReport();
    }
    exportCsv() {
        return this.substrate.exportCsvReport();
    }
    getTriggerPolicy() {
        return this.substrate.getTriggerPolicy();
    }
    setTriggerPolicy(policy) {
        this.substrate.setTriggerPolicy(policy);
    }
    getAllFacts() {
        return this.substrate.getAllFacts();
    }
    getAllSkills() {
        return this.substrate.getAllSkills();
    }
    getSubstrate() {
        return this.substrate;
    }
}
