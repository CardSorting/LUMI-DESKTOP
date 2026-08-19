/**
 * broccoli-disclosure-substrate.ts
 *
 * In-memory zero-GC Broccolidb substrate for registered tool catalogs,
 * deferred schemas, and dynamic activation ledgers (Phase 91 / ADR-043 / Target #83).
 */
import type { DeferredToolDefinition, DeferredToolRow, DisclosureTier, IBroccoliToolDisclosureSubstrate, ToolDisclosureBulkMutationResult, ToolDisclosureConfig, ToolDisclosureDslQueryFilter, ToolDisclosureGroupBy, ToolDisclosureGroupedLane, ToolDisclosureHealthAuditReport, ToolDisclosureMetrics, ToolDisclosureMetricsReport, ToolDisclosureSortBy, ToolDisclosureSortDirection, ToolDisclosureWorkspaceSnapshot } from "../../../core/contracts/tool-disclosure.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliDisclosureSubstrate implements IBroccoliToolDisclosureSubstrate {
    private config;
    private readonly toolCatalog;
    private readonly activatedTools;
    private readonly activationHistory;
    private activeTier;
    private totalSearches;
    private totalSchemasEmitted;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private toolsTable?;
    private auditsTable?;
    constructor(dbKernel?: IBroccoliDatabaseKernel);
    private initDefaultDeferredTools;
    private registerToolDirect;
    setConfig(config: Partial<ToolDisclosureConfig>): void;
    getConfig(): ToolDisclosureConfig;
    private pushUndoRecord;
    undo(): boolean;
    redo(): boolean;
    registerTool(tool: DeferredToolDefinition): void;
    getTool(name: string): DeferredToolDefinition | undefined;
    listTools(): readonly DeferredToolDefinition[];
    removeTool(name: string): boolean;
    activateTool(name: string): boolean;
    deactivateTool(name: string): boolean;
    getActivatedTools(): readonly string[];
    setActiveTier(tier: DisclosureTier): void;
    getActiveTier(): DisclosureTier;
    recordSearch(): void;
    auditHealth(): ToolDisclosureHealthAuditReport;
    getMetrics(): ToolDisclosureMetrics;
    getMetricsReport(): ToolDisclosureMetricsReport;
    getGroupedTools(groupBy?: ToolDisclosureGroupBy, sortBy?: ToolDisclosureSortBy, direction?: ToolDisclosureSortDirection): readonly ToolDisclosureGroupedLane[];
    queryToolsDsl(query: ToolDisclosureDslQueryFilter | string): readonly DeferredToolRow[];
    private parseDslQuery;
    bulkPurgeTools(names: readonly string[]): ToolDisclosureBulkMutationResult;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(): ToolDisclosureWorkspaceSnapshot;
    importSnapshot(snapshot: ToolDisclosureWorkspaceSnapshot): void;
    clear(): void;
}
