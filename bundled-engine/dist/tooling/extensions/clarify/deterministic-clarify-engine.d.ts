/**
 * deterministic-clarify-engine.ts
 *
 * Deterministic In-Memory Inquiry & Intent Disambiguation Engine
 * supporting decision trees, auto-resolution policies, multi-select validation,
 * dependency unlocking, and zero-GC lifecycle management (Phase 85 / ADR-037).
 */
import type { ClarifyAutoPolicy, ClarifyCategory, ClarifyChoice, ClarifyDecisionTree, ClarifyInputMode, ClarifyInquiry, ClarifyPriority, ClarifyResolution, ClarifyWorkspaceSnapshot } from "../../../core/contracts/clarify.contracts.js";
export declare class DeterministicClarifyEngine {
    private readonly inquiries;
    private readonly resolutions;
    private readonly decisionTrees;
    private activeInquiryId?;
    constructor();
    /**
     * Generates a deterministic inquiry ID.
     */
    generateInquiryId(question: string, frame: number): string;
    /**
     * Creates a new structured clarifying inquiry.
     */
    createInquiry(idOrQuestion: string, questionText?: string, choicesRaw?: readonly (string | Partial<ClarifyChoice>)[], mode?: ClarifyInputMode, timeoutMs?: number, frameIndex?: number, options?: {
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
     * Resolves an inquiry with user or automated selections.
     */
    resolveInquiry(inquiryOrId: ClarifyInquiry | string, selectedChoiceIds?: readonly string[], writeInResponse?: string, resolvedBy?: "user" | "timeout" | "default" | "auto_policy" | "system", explanation?: string): ClarifyResolution;
    /**
     * Autonomous Auto-Policy Evaluator.
     */
    evaluateAutoPolicy(inquiryId: string): ClarifyResolution | undefined;
    /**
     * Decision Tree Management.
     */
    createDecisionTree(title: string, rootInquiryId: string): ClarifyDecisionTree;
    stepDecisionTree(treeId: string, inquiryId: string, selectedChoiceId: string): boolean;
    getDecisionTree(treeId: string): ClarifyDecisionTree | undefined;
    listDecisionTrees(): readonly ClarifyDecisionTree[];
    getInquiry(id: string): ClarifyInquiry | undefined;
    getResolution(inquiryId: string): ClarifyResolution | undefined;
    listInquiries(limit?: number): readonly ClarifyInquiry[];
    listResolutions(limit?: number): readonly ClarifyResolution[];
    getActiveInquiry(): ClarifyInquiry | undefined;
    exportSnapshot(): ClarifyWorkspaceSnapshot;
    importSnapshot(snapshot: ClarifyWorkspaceSnapshot): void;
    clear(): void;
}
