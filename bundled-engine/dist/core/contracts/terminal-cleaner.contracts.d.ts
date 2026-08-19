/**
 * terminal-cleaner.contracts.ts
 *
 * Core contracts, interfaces, and invariants for Deterministic Terminal ANSI Sanitizer,
 * Display Control Byte Filter & Binary Asset Guard Subsystem (Phase 136 / ADR-112 / Target #76).
 */
export type AnsiCleanMode = "strip_all" | "sanitize_display" | "preserve_safe";
export type BinaryAssetClassification = "text" | "binary" | "opaque_document" | "pdf";
export interface TerminalCleanResult {
    cleanedText: string;
    originalLength: number;
    cleanedLength: number;
    ansiCodesCount: number;
    controlCharsCount: number;
    carriageReturnsNormalized: number;
    reductionRatio: number;
    durationMs: number;
}
export interface TerminalCleanerConfig {
    enabled: boolean;
    stripAnsiSequences: boolean;
    normalizeCarriageReturns: boolean;
    stripControlChars: boolean;
    guardOpaqueDocuments: boolean;
}
export interface TerminalCleanerMetrics {
    totalStringsCleaned: number;
    ansiSequencesStripped: number;
    controlCharsFiltered: number;
    opaqueDocumentWritesBlocked: number;
    fastPathPasses: number;
}
export interface TerminalCleanerWorkspaceSnapshot {
    snapshotId: string;
    timestamp: number;
    config: TerminalCleanerConfig;
    metrics: TerminalCleanerMetrics;
    events?: readonly TerminalCleanEventRow[];
}
export declare const DEFAULT_TERMINAL_CLEANER_CONFIG: TerminalCleanerConfig;
export declare const TERMINAL_KNOWN_BINARY_EXTENSIONS: Set<string>;
export declare const TERMINAL_OPAQUE_DOCUMENT_EXTENSIONS: Set<string>;
export interface TerminalCleanEventRow {
    id: string;
    mode: AnsiCleanMode;
    originalLength: number;
    cleanedLength: number;
    ansiCodesCount: number;
    controlCharsCount: number;
    durationMs: number;
    timestamp: number;
    [key: string]: unknown;
}
export interface TerminalCleanerAuditRow {
    auditId: string;
    totalEvents: number;
    totalAnsiStripped: number;
    totalControlBytesStripped: number;
    healthStatus: TerminalCleanerHealthStatus;
    timestamp: number;
    [key: string]: unknown;
}
export type TerminalCleanerHealthStatus = "optimal" | "healthy" | "degraded" | "critical";
export interface TerminalCleanerHealthAuditReport {
    totalStringsCleaned: number;
    ansiSequencesStripped: number;
    controlCharsFiltered: number;
    opaqueDocumentWritesBlocked: number;
    fastPathRatio: number;
    healthStatus: TerminalCleanerHealthStatus;
    recommendations: string[];
}
export interface TerminalCleanerMetricsReport {
    totalStringsCleaned: number;
    ansiSequencesStripped: number;
    controlCharsFiltered: number;
    opaqueDocumentWritesBlocked: number;
    fastPathPasses: number;
    avgDurationMs: number;
    eventsByMode: Record<string, number>;
}
export type TerminalCleanerGroupBy = "mode" | "status" | "reductionTier";
export type TerminalCleanerSortBy = "timestamp" | "originalLength" | "durationMs" | "ansiCount";
export type TerminalCleanerSortDirection = "asc" | "desc";
export interface TerminalCleanerGroupedLane {
    key: string;
    title: string;
    count: number;
    events: readonly TerminalCleanEventRow[];
}
export interface TerminalCleanerDslQueryFilter {
    rawQuery?: string;
    mode?: AnsiCleanMode;
    minAnsiCount?: number;
    minDurationMs?: number;
    textTerms?: string[];
}
export interface TerminalCleanerMutationUndoRecord {
    mutationType: "add_event" | "bulk_purge" | "clear" | "config_change";
    previousSnapshot: TerminalCleanerWorkspaceSnapshot;
    nextSnapshot: TerminalCleanerWorkspaceSnapshot;
    timestampMs: number;
}
export interface TerminalCleanerBulkMutationResult {
    matchedCount: number;
    modifiedCount: number;
    affectedEventIds: readonly string[];
}
export interface IBroccoliTerminalCleanerSubstrate {
    recordEvent(event: TerminalCleanEventRow): void;
    getEvent(id: string): TerminalCleanEventRow | undefined;
    listEvents(): readonly TerminalCleanEventRow[];
    removeEvent(id: string): boolean;
    clear(): void;
    auditHealth(): TerminalCleanerHealthAuditReport;
    getMetrics(): TerminalCleanerMetricsReport;
    getGroupedEvents(groupBy?: TerminalCleanerGroupBy, sortBy?: TerminalCleanerSortBy, direction?: TerminalCleanerSortDirection): readonly TerminalCleanerGroupedLane[];
    queryEventsDsl(query: TerminalCleanerDslQueryFilter | string): readonly TerminalCleanEventRow[];
    bulkPurgeEvents(ids: readonly string[]): TerminalCleanerBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(): TerminalCleanerWorkspaceSnapshot;
    importSnapshot(snapshot: TerminalCleanerWorkspaceSnapshot): void;
}
