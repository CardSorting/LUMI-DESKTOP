/**
 * tool-disclosure-supervisor.ts
 *
 * Master Tool Disclosure Supervisor coordinating progressive tool disclosure,
 * dynamic tier evaluation, and deferred tool dispatching (Phase 91 / ADR-043 / Target #83).
 */
import type { DeferredToolDefinition, DeferredToolRow, DisclosureManifest, ToolDisclosureConfig, ToolDisclosureDslQueryFilter, ToolDisclosureGroupBy, ToolDisclosureGroupedLane, ToolDisclosureHealthAuditReport, ToolDisclosureMetrics, ToolDisclosureMetricsReport, ToolDisclosureSortBy, ToolDisclosureSortDirection, ToolDisclosureWorkspaceSnapshot, ToolSearchResult } from "../../../core/contracts/tool-disclosure.contracts.js";
import { DeterministicToolDiscloser } from "../../../tooling/extensions/disclosure/deterministic-tool-discloser.js";
import { BroccoliDisclosureSubstrate } from "../../../sessions/extensions/disclosure/broccoli-disclosure-substrate.js";
export declare class ToolDisclosureSupervisor {
    private readonly discloser;
    private readonly substrate;
    constructor(discloser: DeterministicToolDiscloser, substrate: BroccoliDisclosureSubstrate);
    getSubstrate(): BroccoliDisclosureSubstrate;
    getDiscloser(): DeterministicToolDiscloser;
    configure(config: Partial<ToolDisclosureConfig>): void;
    getConfig(): ToolDisclosureConfig;
    registerTool(tool: DeferredToolDefinition): void;
    removeTool(name: string): boolean;
    /**
     * Searches the deferred tool catalog.
     */
    searchTools(query: string, tag?: string, namespace?: string): ToolSearchResult;
    /**
     * Describes a deferred tool in detail.
     */
    describeTool(name: string): DeferredToolDefinition | undefined;
    /**
     * Marks a deferred tool as activated in the session.
     */
    activateTool(name: string): boolean;
    deactivateTool(name: string): boolean;
    /**
     * Returns disclosure tier and active catalog manifest.
     */
    getManifest(tokenBudget?: number): DisclosureManifest;
    /**
     * Returns current workspace snapshot.
     */
    getStats(): ToolDisclosureWorkspaceSnapshot;
    /**
     * Lists all activated tools in the session.
     */
    getActivatedTools(): readonly string[];
    auditHealth(): ToolDisclosureHealthAuditReport;
    getMetrics(): ToolDisclosureMetrics;
    getMetricsReport(): ToolDisclosureMetricsReport;
    getGroupedTools(groupBy?: ToolDisclosureGroupBy, sortBy?: ToolDisclosureSortBy, direction?: ToolDisclosureSortDirection): readonly ToolDisclosureGroupedLane[];
    queryDsl(query: ToolDisclosureDslQueryFilter | string): readonly DeferredToolRow[];
    bulkPurge(names: readonly string[]): import("../../../core/contracts/tool-disclosure.contracts.js").ToolDisclosureBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
}
