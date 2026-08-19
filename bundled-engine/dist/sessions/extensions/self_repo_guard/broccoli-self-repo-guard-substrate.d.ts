/**
 * broccoli-self-repo-guard-substrate.ts
 *
 * In-memory zero-GC Broccolidb substrate for caching self-repository guard configuration,
 * incident audit logs, mutation safety metrics, and multi-criteria swimlanes (Phase 138 / ADR-114 / Target #78).
 */
import type { IBroccoliSelfRepoGuardSubstrate, SelfRepoGuardBulkMutationResult, SelfRepoGuardConfig, SelfRepoGuardDslQueryFilter, SelfRepoGuardGroupBy, SelfRepoGuardGroupedLane, SelfRepoGuardHealthAuditReport, SelfRepoGuardIncident, SelfRepoGuardIncidentRow, SelfRepoGuardMetrics, SelfRepoGuardMetricsReport, SelfRepoGuardSortBy, SelfRepoGuardSortDirection, SelfRepoGuardWorkspaceSnapshot } from "../../../core/contracts/self-repo-guard.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliSelfRepoGuardSubstrate implements IBroccoliSelfRepoGuardSubstrate {
    private config;
    private metrics;
    private readonly incidents;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private incidentsTable?;
    private auditsTable?;
    constructor(dbKernel?: IBroccoliDatabaseKernel);
    setConfig(config: Partial<SelfRepoGuardConfig>): void;
    getConfig(): SelfRepoGuardConfig;
    private pushUndoRecord;
    undo(): boolean;
    redo(): boolean;
    recordIncident(incident: SelfRepoGuardIncidentRow): void;
    recordBlockedIncident(incident: SelfRepoGuardIncident): void;
    recordCommandInspected(): void;
    recordSafeOperation(): void;
    recordForeignMutation(): void;
    getIncident(id: string): SelfRepoGuardIncidentRow | undefined;
    listIncidents(): readonly SelfRepoGuardIncidentRow[];
    getIncidents(): readonly SelfRepoGuardIncident[];
    removeIncident(id: string): boolean;
    auditHealth(): SelfRepoGuardHealthAuditReport;
    getMetrics(): SelfRepoGuardMetrics;
    getMetricsReport(): SelfRepoGuardMetricsReport;
    getGroupedIncidents(groupBy?: SelfRepoGuardGroupBy, sortBy?: SelfRepoGuardSortBy, direction?: SelfRepoGuardSortDirection): readonly SelfRepoGuardGroupedLane[];
    queryIncidentsDsl(query: SelfRepoGuardDslQueryFilter | string): readonly SelfRepoGuardIncidentRow[];
    private parseDslQuery;
    bulkPurgeIncidents(ids: readonly string[]): SelfRepoGuardBulkMutationResult;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(): SelfRepoGuardWorkspaceSnapshot;
    createSnapshot(snapshotId: string): SelfRepoGuardWorkspaceSnapshot;
    importSnapshot(snapshot: SelfRepoGuardWorkspaceSnapshot): void;
    restoreSnapshot(snapshot: SelfRepoGuardWorkspaceSnapshot): void;
    clear(): void;
}
