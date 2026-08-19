/**
 * prompt-cache-supervisor.ts
 *
 * Master Prompt Cache Supervisor coordinating byte-stable system envelopes,
 * 4-breakpoint cache control planning, and <think> reasoning scrubbing (Phase 93 / ADR-045 / Target #82).
 */
import type { ByteStablePromptEnvelope, PromptCacheBreakpointRow, PromptCacheConfig, PromptCacheDslQueryFilter, PromptCacheGroupBy, PromptCacheGroupedLane, PromptCacheHealthAuditReport, PromptCacheMetrics, PromptCacheMetricsReport, PromptCacheSortBy, PromptCacheSortDirection, ReasoningSanitizationResult } from "../../../core/contracts/prompt-cache.contracts.js";
import { DeterministicPromptCacher } from "../../../tooling/extensions/prompt/deterministic-prompt-cacher.js";
import { BroccoliPromptCacheSubstrate } from "../../../sessions/extensions/prompt/broccoli-prompt-cache-substrate.js";
export declare class PromptCacheSupervisor {
    private readonly cacher;
    private readonly substrate;
    constructor(cacher: DeterministicPromptCacher, substrate: BroccoliPromptCacheSubstrate);
    getSubstrate(): BroccoliPromptCacheSubstrate;
    getCacher(): DeterministicPromptCacher;
    configure(config: Partial<PromptCacheConfig>): void;
    getConfig(): PromptCacheConfig;
    /**
     * Generates and stores a byte-stable prompt cache plan.
     */
    generatePlan(systemPrompt: string, messages?: readonly {
        role: string;
        content?: string;
    }[], tools?: readonly unknown[]): ByteStablePromptEnvelope;
    /**
     * Scrubs raw <think> tags and chain-of-thought tokens from assistant outputs.
     */
    sanitizeAssistantResponse(rawContent: string): ReasoningSanitizationResult;
    /**
     * Retrieves the latest active prompt cache envelope.
     */
    getLatestEnvelope(): ByteStablePromptEnvelope | undefined;
    /**
     * Retrieves the sanitization history.
     */
    getSanitizationStats(): readonly ReasoningSanitizationResult[];
    auditHealth(): PromptCacheHealthAuditReport;
    getMetrics(): PromptCacheMetrics;
    getMetricsReport(): PromptCacheMetricsReport;
    getGroupedBreakpoints(groupBy?: PromptCacheGroupBy, sortBy?: PromptCacheSortBy, direction?: PromptCacheSortDirection): readonly PromptCacheGroupedLane[];
    queryDsl(query: PromptCacheDslQueryFilter | string): readonly PromptCacheBreakpointRow[];
    bulkPurge(ids: readonly string[]): import("../../../core/contracts/prompt-cache.contracts.js").PromptCacheBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
}
