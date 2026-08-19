/**
 * broccoli-review-substrate.ts
 *
 * In-memory zero-GC Broccolidb repository for background review results, candidate facts,
 * session titles, and telemetry insights (Phase 96 / ADR-048 / Target #67).
 */
import type { BackgroundReviewBulkMutationResult, BackgroundReviewDslQueryFilter, BackgroundReviewGroupBy, BackgroundReviewGroupedLane, BackgroundReviewHealthAuditReport, BackgroundReviewMetricsReport, BackgroundReviewSortBy, BackgroundReviewSortDirection, CandidateFactItem, CandidateSkillItem, IBroccoliReviewSubstrate, ReviewTriggerPolicy, ReviewWorkspaceSnapshot, SessionInsightsBreakdown, TurnReviewResult } from "../../../core/contracts/background-review.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliReviewSubstrate implements IBroccoliReviewSubstrate {
    private reviews;
    private latestInsights?;
    private currentTitle?;
    private triggerPolicy;
    private readonly auditLogs;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private reviewsTable?;
    private factsTable?;
    private skillsTable?;
    private auditsTable?;
    constructor(dbKernel?: IBroccoliDatabaseKernel);
    private pushUndoRecord;
    undo(): boolean;
    redo(): boolean;
    recordReview(review: TurnReviewResult): void;
    getReview(reviewId: string): TurnReviewResult | undefined;
    listReviews(): readonly TurnReviewResult[];
    getReviews(): readonly TurnReviewResult[];
    getLatestReview(): TurnReviewResult | undefined;
    getAllFacts(): readonly CandidateFactItem[];
    getAllSkills(): readonly CandidateSkillItem[];
    setLatestInsights(insights: SessionInsightsBreakdown): void;
    getLatestInsights(): SessionInsightsBreakdown | undefined;
    setCurrentTitle(title: string): void;
    getCurrentTitle(): string | undefined;
    setTitle(title: string): void;
    getTitle(): string | undefined;
    getTriggerPolicy(): ReviewTriggerPolicy;
    setTriggerPolicy(policy: ReviewTriggerPolicy): void;
    auditHealth(): BackgroundReviewHealthAuditReport;
    getMetrics(): BackgroundReviewMetricsReport;
    getGroupedReviews(groupBy?: BackgroundReviewGroupBy, sortBy?: BackgroundReviewSortBy, direction?: BackgroundReviewSortDirection): readonly BackgroundReviewGroupedLane[];
    queryReviewsDsl(query: BackgroundReviewDslQueryFilter | string): readonly TurnReviewResult[];
    private parseDslQuery;
    bulkPurgeReviews(reviewIds: readonly string[]): BackgroundReviewBulkMutationResult;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(): ReviewWorkspaceSnapshot;
    importSnapshot(snapshot: ReviewWorkspaceSnapshot): void;
    private recordAuditRow;
    clear(): void;
}
