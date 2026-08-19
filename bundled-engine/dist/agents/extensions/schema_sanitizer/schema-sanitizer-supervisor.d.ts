/**
 * schema-sanitizer-supervisor.ts
 *
 * Master supervisor managing JSON Schema sanitization before LLM API dispatch,
 * bidirectional argument restoration before tool execution, and metrics aggregation (Phase 139 / ADR-115 / Target #80).
 */
import type { BroccoliSchemaSanitizerSubstrate } from "../../../sessions/extensions/schema_sanitizer/broccoli-schema-sanitizer-substrate.js";
import type { DeterministicSchemaSanitizerEngine } from "./deterministic-schema-sanitizer-engine.js";
import type { SchemaSanitizationEventRow, SchemaSanitizationResult, SchemaSanitizerConfig, SchemaSanitizerDslQueryFilter, SchemaSanitizerGroupBy, SchemaSanitizerHealthAuditReport, SchemaSanitizerMetrics, SchemaSanitizerMetricsReport, SchemaSanitizerSortBy, SchemaSanitizerSortDirection } from "../../../core/contracts/schema-sanitizer.contracts.js";
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
export declare class SchemaSanitizerSupervisor {
    private readonly substrate;
    private readonly engine;
    constructor(substrate: BroccoliSchemaSanitizerSubstrate, engine: DeterministicSchemaSanitizerEngine);
    getSubstrate(): BroccoliSchemaSanitizerSubstrate;
    getEngine(): DeterministicSchemaSanitizerEngine;
    configure(config: Partial<SchemaSanitizerConfig>): void;
    getConfig(): SchemaSanitizerConfig;
    getMetrics(): SchemaSanitizerMetrics;
    getMetricsReport(): SchemaSanitizerMetricsReport;
    auditHealth(): SchemaSanitizerHealthAuditReport;
    /**
     * Sanitizes a JSON tool parameters schema for cross-provider compatibility.
     */
    sanitizeToolSchema(rawSchema: Record<string, unknown>, schemaName?: string): SchemaSanitizationResult;
    /**
     * Deep-copies and sanitizes an array of LUMI tool definitions.
     */
    sanitizeToolDefinitions(tools: readonly ToolDefinition[]): ToolDefinition[];
    /**
     * Maps model-emitted argument keys back to original raw wire names before execution.
     */
    unrenameToolArgs(paramsSchema: Record<string, unknown> | undefined, args: Record<string, unknown> | undefined): Record<string, unknown>;
    /**
     * Validates if a property key complies with standard LLM provider key constraints.
     */
    validatePropertyKey(key: string): boolean;
    getGroupedEvents(groupBy?: SchemaSanitizerGroupBy, sortBy?: SchemaSanitizerSortBy, direction?: SchemaSanitizerSortDirection): readonly import("../../../core/contracts/schema-sanitizer.contracts.js").SchemaSanitizerGroupedLane[];
    queryDsl(query: SchemaSanitizerDslQueryFilter | string): readonly SchemaSanitizationEventRow[];
    bulkPurge(ids: readonly string[]): import("../../../core/contracts/schema-sanitizer.contracts.js").SchemaSanitizerBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
}
