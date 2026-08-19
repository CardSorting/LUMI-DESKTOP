/**
 * broccoli-schema-sanitizer-substrate.ts
 *
 * In-memory zero-GC Broccolidb substrate for caching tool parameter schema transformation rules,
 * key mapping dictionaries, sanitization events, and metrics (Phase 139 / ADR-115 / Target #80).
 */
import type { IBroccoliSchemaSanitizerSubstrate, SchemaSanitizationEventRow, SchemaSanitizerBulkMutationResult, SchemaSanitizerConfig, SchemaSanitizerDslQueryFilter, SchemaSanitizerGroupBy, SchemaSanitizerGroupedLane, SchemaSanitizerHealthAuditReport, SchemaSanitizerMetrics, SchemaSanitizerMetricsReport, SchemaSanitizerSortBy, SchemaSanitizerSortDirection, SchemaSanitizerWorkspaceSnapshot } from "../../../core/contracts/schema-sanitizer.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliSchemaSanitizerSubstrate implements IBroccoliSchemaSanitizerSubstrate {
    private config;
    private metrics;
    private readonly events;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private eventsTable?;
    private auditsTable?;
    constructor(dbKernel?: IBroccoliDatabaseKernel);
    setConfig(config: Partial<SchemaSanitizerConfig>): void;
    getConfig(): SchemaSanitizerConfig;
    private pushUndoRecord;
    undo(): boolean;
    redo(): boolean;
    recordSchemaSanitized(invalidKeysCount: number, nullableUnionsCount: number, refSiblingsCount: number, topLevelCombinatorsCount: number): void;
    recordArgumentUnrenamed(): void;
    recordEvent(event: SchemaSanitizationEventRow): void;
    getEvent(id: string): SchemaSanitizationEventRow | undefined;
    listEvents(): readonly SchemaSanitizationEventRow[];
    removeEvent(id: string): boolean;
    auditHealth(): SchemaSanitizerHealthAuditReport;
    getMetrics(): SchemaSanitizerMetrics;
    getMetricsReport(): SchemaSanitizerMetricsReport;
    getGroupedEvents(groupBy?: SchemaSanitizerGroupBy, sortBy?: SchemaSanitizerSortBy, direction?: SchemaSanitizerSortDirection): readonly SchemaSanitizerGroupedLane[];
    queryEventsDsl(query: SchemaSanitizerDslQueryFilter | string): readonly SchemaSanitizationEventRow[];
    private parseDslQuery;
    bulkPurgeEvents(ids: readonly string[]): SchemaSanitizerBulkMutationResult;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(): SchemaSanitizerWorkspaceSnapshot;
    createSnapshot(snapshotId: string): SchemaSanitizerWorkspaceSnapshot;
    importSnapshot(snapshot: SchemaSanitizerWorkspaceSnapshot): void;
    restoreSnapshot(snapshot: SchemaSanitizerWorkspaceSnapshot): void;
    clear(): void;
}
