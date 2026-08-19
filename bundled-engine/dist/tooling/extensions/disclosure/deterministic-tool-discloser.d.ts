/**
 * deterministic-tool-discloser.ts
 *
 * In-memory zero-GC progressive tool disclosure engine with tiered token budgeting (Phase 91 / ADR-043).
 */
import type { DeferredToolDefinition, DisclosureManifest, ToolSearchResult } from "../../../core/contracts/tool-disclosure.contracts.js";
export declare class DeterministicToolDiscloser {
    private toolCatalog;
    constructor();
    private initDefaultDeferredTools;
    /**
     * Registers a deferred tool into the catalog.
     */
    registerTool(tool: DeferredToolDefinition): void;
    /**
     * Retrieves a tool by name.
     */
    getTool(name: string): DeferredToolDefinition | undefined;
    /**
     * Searches the deferred tool catalog by query, tag, or namespace.
     */
    search(query: string, tag?: string, namespace?: string): ToolSearchResult;
    /**
     * Evaluates the active disclosure tier based on catalog size and token budget.
     */
    determineDisclosureTier(tokenBudget?: number): DisclosureManifest;
    /**
     * Lists all registered deferred tools.
     */
    listAll(): readonly DeferredToolDefinition[];
    /**
     * Resets catalog to defaults.
     */
    reset(): void;
    formatToolDefinition(tool: DeferredToolDefinition): string;
    formatDisclosureManifest(manifest: DisclosureManifest): string;
}
