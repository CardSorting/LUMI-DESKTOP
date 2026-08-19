/**
 * broccoli-clarify-substrate.ts
 *
 * In-memory zero-GC Broccolidb substrate leveraging the Hybrid BroccoliDB Kernel
 * for Clarification inquiries, resolution ledgers, decision tree states, and SLA health audits (Phase 85 / ADR-037).
 */
import type { ClarifyBulkMutationResult, ClarifyDecisionTree, ClarifyDslQueryFilter, ClarifyGroupBy, ClarifyGroupedLane, ClarifyHealthAuditReport, ClarifyInquiry, ClarifyMetricsReport, ClarifyResolution, ClarifySortBy, ClarifySortDirection, ClarifyStatus, ClarifyWorkspaceSnapshot, IBroccoliClarifySubstrate } from "../../../core/contracts/clarify.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliClarifySubstrate implements IBroccoliClarifySubstrate {
    private inquiries;
    private readonly resolutions;
    private readonly decisionTrees;
    private readonly auditLogs;
    private activeInquiryId?;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private inquiriesTable?;
    private resolutionsTable?;
    private auditsTable?;
    constructor(dbKernel?: IBroccoliDatabaseKernel);
    private pushUndoRecord;
    undo(): boolean;
    redo(): boolean;
    recordInquiry(inquiry: ClarifyInquiry): void;
    recordResolution(resolution: ClarifyResolution): void;
    updateInquiryStatus(id: string, status: ClarifyStatus): boolean;
    getInquiry(id: string): ClarifyInquiry | undefined;
    getResolution(inquiryId: string): ClarifyResolution | undefined;
    listInquiries(limit?: number): readonly ClarifyInquiry[];
    listResolutions(limit?: number): readonly ClarifyResolution[];
    createDecisionTree(title: string, rootInquiryId: string): ClarifyDecisionTree;
    getDecisionTree(treeId: string): ClarifyDecisionTree | undefined;
    listDecisionTrees(): readonly ClarifyDecisionTree[];
    stepDecisionTree(treeId: string, inquiryId: string, selectedChoiceId: string): boolean;
    auditClarifyHealth(): ClarifyHealthAuditReport;
    getClarifyMetrics(): ClarifyMetricsReport;
    getGroupedInquiries(groupBy?: ClarifyGroupBy, sortBy?: ClarifySortBy, direction?: ClarifySortDirection): readonly ClarifyGroupedLane[];
    queryInquiriesDsl(query: ClarifyDslQueryFilter | string): readonly ClarifyInquiry[];
    private parseDslQuery;
    bulkResolveInquiries(inquiryIds: readonly string[], defaultChoiceId?: string): ClarifyBulkMutationResult;
    bulkCancelInquiries(inquiryIds: readonly string[]): ClarifyBulkMutationResult;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(): ClarifyWorkspaceSnapshot;
    importSnapshot(snapshot: ClarifyWorkspaceSnapshot): void;
    recordAudit(action: string, operator: string, inquiryId: string, details: string): void;
    clear(): void;
}
