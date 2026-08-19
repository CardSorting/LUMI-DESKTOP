/**
 * clarify-inquiry-supervisor.ts
 *
 * Master Clarification Supervisor managing interactive multi-choice inquiries,
 * user disambiguation bridges, grill-me interviews, decision-tree traversals,
 * auto-resolution fallbacks, and SLA health audits (Phase 85 / ADR-037).
 */
import type { ClarifyAutoPolicy, ClarifyBulkMutationResult, ClarifyCategory, ClarifyChoice, ClarifyDecisionTree, ClarifyDslQueryFilter, ClarifyGroupBy, ClarifyGroupedLane, ClarifyHealthAuditReport, ClarifyInputMode, ClarifyInquiry, ClarifyMetricsReport, ClarifyPriority, ClarifyResolution, ClarifySortBy, ClarifySortDirection, ClarifyStatus, ClarifyWorkspaceSnapshot } from "../../../core/contracts/clarify.contracts.js";
import { DeterministicClarifyEngine } from "../../../tooling/extensions/clarify/deterministic-clarify-engine.js";
import { BroccoliClarifySubstrate } from "../../../sessions/extensions/clarify/broccoli-clarify-substrate.js";
export declare class ClarifyInquirySupervisor {
    private readonly engine;
    private readonly substrate;
    private currentFrame;
    constructor(engine: DeterministicClarifyEngine, substrate: BroccoliClarifySubstrate);
    setFrameIndex(frame: number): void;
    /**
     * Prompts the user with a structured clarifying question and records it.
     */
    askQuestion(question: string, choicesRaw?: readonly (string | Partial<ClarifyChoice>)[], mode?: ClarifyInputMode, timeoutMs?: number, options?: {
        category?: ClarifyCategory;
        priority?: ClarifyPriority;
        autoPolicy?: ClarifyAutoPolicy;
        defaultChoiceId?: string;
        tags?: readonly string[];
        dependencies?: readonly string[];
        description?: string;
        metadata?: Record<string, unknown>;
    }): ClarifyInquiry;
    /**
     * Resolves an inquiry with choice selections.
     */
    resolveInquiry(inquiryId: string, selectedChoiceIds?: readonly string[], writeInResponse?: string, resolvedBy?: "user" | "timeout" | "default" | "auto_policy" | "system", explanation?: string): ClarifyResolution;
    /**
     * Evaluates and applies auto-resolution policy.
     */
    autoResolve(inquiryId: string): ClarifyResolution | undefined;
    /**
     * Grill-Me interview session starter: creates an interactive multi-step decision tree.
     */
    startGrillMeInterview(title: string, rootQuestion: string, rootChoices: readonly string[]): ClarifyDecisionTree;
    stepDecisionTree(treeId: string, inquiryId: string, selectedChoiceId: string): boolean;
    getDecisionTree(treeId: string): ClarifyDecisionTree | undefined;
    listDecisionTrees(): readonly ClarifyDecisionTree[];
    getInquiry(id: string): ClarifyInquiry | undefined;
    getResolution(inquiryId: string): ClarifyResolution | undefined;
    listInquiries(limit?: number): readonly ClarifyInquiry[];
    listResolutions(limit?: number): readonly ClarifyResolution[];
    updateInquiryStatus(id: string, status: ClarifyStatus): boolean;
    auditHealth(): ClarifyHealthAuditReport;
    getMetrics(): ClarifyMetricsReport;
    getGroupedInquiries(groupBy?: ClarifyGroupBy, sortBy?: ClarifySortBy, direction?: ClarifySortDirection): readonly ClarifyGroupedLane[];
    queryDsl(query: ClarifyDslQueryFilter | string): readonly ClarifyInquiry[];
    bulkResolve(inquiryIds: readonly string[], defaultChoiceId?: string): ClarifyBulkMutationResult;
    bulkCancel(inquiryIds: readonly string[]): ClarifyBulkMutationResult;
    getStats(): ClarifyWorkspaceSnapshot;
    undo(): boolean;
    redo(): boolean;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
    getEngine(): DeterministicClarifyEngine;
    getSubstrate(): BroccoliClarifySubstrate;
}
