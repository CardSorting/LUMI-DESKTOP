/**
 * broccoli-display-substrate.ts
 *
 * In-memory zero-GC Broccolidb substrate leveraging the Hybrid BroccoliDB Kernel
 * for Virtual Display actions, Set-of-Marks UI element trees, and SLA health audits (Phase 88 / ADR-040).
 */
import type { ComputerActionResult, ComputerUseBulkMutationResult, ComputerUseDslQueryFilter, ComputerUseGroupBy, ComputerUseGroupedLane, ComputerUseHealthAuditReport, ComputerUseMetricsReport, ComputerUseSortBy, ComputerUseSortDirection, ComputerWorkspaceSnapshot, IBroccoliDisplaySubstrate } from "../../../core/contracts/computer-use.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliDisplaySubstrate implements IBroccoliDisplaySubstrate {
    private readonly actions;
    private displayWidth;
    private displayHeight;
    private windowCount;
    private elementCount;
    private currentCursor;
    private readonly auditLogs;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private actionsTable?;
    private elementsTable?;
    private auditsTable?;
    constructor(dbKernel?: IBroccoliDatabaseKernel);
    private pushUndoRecord;
    undo(): boolean;
    redo(): boolean;
    recordAction(result: ComputerActionResult): void;
    getAction(actionId: string): ComputerActionResult | undefined;
    listActions(limit?: number): readonly ComputerActionResult[];
    auditHealth(): ComputerUseHealthAuditReport;
    getMetrics(): ComputerUseMetricsReport;
    getGroupedActions(groupBy?: ComputerUseGroupBy, sortBy?: ComputerUseSortBy, direction?: ComputerUseSortDirection): readonly ComputerUseGroupedLane[];
    queryActionsDsl(query: ComputerUseDslQueryFilter | string): readonly ComputerActionResult[];
    private parseDslQuery;
    bulkPurgeActions(actionIds: readonly string[]): ComputerUseBulkMutationResult;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(): ComputerWorkspaceSnapshot;
    importSnapshot(snapshot: ComputerWorkspaceSnapshot): void;
    recordAudit(actionId: string, action: string, operator: string, details: string): void;
    clear(): void;
}
