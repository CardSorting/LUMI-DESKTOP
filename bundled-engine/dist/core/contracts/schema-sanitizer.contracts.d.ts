/**
 * schema-sanitizer.contracts.ts
 *
 * Core contracts, interfaces, and invariants for Deterministic Tool Parameter Schema Sanitizer,
 * Non-Conforming Key Bidirectional Rewriter & LLM GBNF Grammar Firewall Subsystem (Phase 139 / ADR-115 / Target #80).
 */
export interface SchemaSanitizerConfig {
    enabled: boolean;
    enforceConformingKeys: boolean;
    collapseNullableUnions: boolean;
    stripRefSiblings: boolean;
    stripTopLevelCombinators: boolean;
    maxPropertyKeyLength: number;
}
export interface SchemaSanitizationResult {
    sanitizedSchema: Record<string, unknown>;
    renamedKeys: Record<string, string>;
    mutationsApplied: readonly string[];
    warnings: readonly string[];
}
export interface SchemaSanitizerMetrics {
    totalSchemasSanitized: number;
    invalidPropertyKeysRenamed: number;
    nullableUnionsCollapsed: number;
    refSiblingsStripped: number;
    topLevelCombinatorsCleaned: number;
    argumentsUnrenamed: number;
}
export interface SchemaSanitizerWorkspaceSnapshot {
    snapshotId: string;
    timestamp: number;
    config: SchemaSanitizerConfig;
    metrics: SchemaSanitizerMetrics;
    events?: readonly SchemaSanitizationEventRow[];
}
export declare const PROPERTY_KEY_REGEX: RegExp;
export declare const PROPERTY_KEY_INVALID_CHARS_REGEX: RegExp;
export declare const FORBIDDEN_REF_SIBLING_KEYWORDS: Set<string>;
export declare const TOP_LEVEL_FORBIDDEN_COMBINATORS: Set<string>;
export declare const DEFAULT_SCHEMA_SANITIZER_CONFIG: SchemaSanitizerConfig;
export interface SchemaSanitizationEventRow {
    eventId: string;
    schemaName: string;
    mutationsApplied: readonly string[];
    renamedKeyCount: number;
    warnings: readonly string[];
    timestamp: number;
    [key: string]: unknown;
}
export interface SchemaSanitizerAuditRow {
    auditId: string;
    totalSchemas: number;
    totalRenamedKeys: number;
    totalCollapsedUnions: number;
    totalStrippedSiblings: number;
    healthStatus: SchemaSanitizerHealthStatus;
    timestamp: number;
    [key: string]: unknown;
}
export type SchemaSanitizerHealthStatus = "optimal" | "healthy" | "degraded" | "critical";
export interface SchemaSanitizerHealthAuditReport {
    totalSchemasSanitized: number;
    invalidPropertyKeysRenamed: number;
    nullableUnionsCollapsed: number;
    refSiblingsStripped: number;
    topLevelCombinatorsCleaned: number;
    argumentsUnrenamed: number;
    healthStatus: SchemaSanitizerHealthStatus;
    recommendations: string[];
}
export interface SchemaSanitizerMetricsReport {
    totalSchemasSanitized: number;
    invalidPropertyKeysRenamed: number;
    nullableUnionsCollapsed: number;
    refSiblingsStripped: number;
    topLevelCombinatorsCleaned: number;
    argumentsUnrenamed: number;
    mutationRatePercent: number;
    mutationsBreakdown: Record<string, number>;
}
export type SchemaSanitizerGroupBy = "schemaName" | "mutationType";
export type SchemaSanitizerSortBy = "timestamp" | "renamedKeyCount" | "schemaName";
export type SchemaSanitizerSortDirection = "asc" | "desc";
export interface SchemaSanitizerGroupedLane {
    key: string;
    title: string;
    count: number;
    events: readonly SchemaSanitizationEventRow[];
}
export interface SchemaSanitizerDslQueryFilter {
    rawQuery?: string;
    schemaName?: string;
    mutationType?: string;
    textTerms?: string[];
}
export interface SchemaSanitizerMutationUndoRecord {
    mutationType: "add_event" | "bulk_purge" | "clear" | "config_change";
    previousSnapshot: SchemaSanitizerWorkspaceSnapshot;
    nextSnapshot: SchemaSanitizerWorkspaceSnapshot;
    timestampMs: number;
}
export interface SchemaSanitizerBulkMutationResult {
    matchedCount: number;
    modifiedCount: number;
    affectedEventIds: readonly string[];
}
export interface IBroccoliSchemaSanitizerSubstrate {
    recordEvent(event: SchemaSanitizationEventRow): void;
    getEvent(id: string): SchemaSanitizationEventRow | undefined;
    listEvents(): readonly SchemaSanitizationEventRow[];
    removeEvent(id: string): boolean;
    clear(): void;
    auditHealth(): SchemaSanitizerHealthAuditReport;
    getMetrics(): SchemaSanitizerMetrics;
    getMetricsReport(): SchemaSanitizerMetricsReport;
    getGroupedEvents(groupBy?: SchemaSanitizerGroupBy, sortBy?: SchemaSanitizerSortBy, direction?: SchemaSanitizerSortDirection): readonly SchemaSanitizerGroupedLane[];
    queryEventsDsl(query: SchemaSanitizerDslQueryFilter | string): readonly SchemaSanitizationEventRow[];
    bulkPurgeEvents(ids: readonly string[]): SchemaSanitizerBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(): SchemaSanitizerWorkspaceSnapshot;
    importSnapshot(snapshot: SchemaSanitizerWorkspaceSnapshot): void;
}
