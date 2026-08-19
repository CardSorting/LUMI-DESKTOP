/**
 * broccoli-url-safety-substrate.ts
 *
 * In-memory Hybrid BroccoliDB repository storing URL safety checks, SSRF attempts,
 * custom hostname policies, multi-criteria swimlanes, natural query DSL,
 * SLA health audits, and multi-format exporters (Phase 118 / ADR-094 / Target #87).
 */
import { type UrlSafetyCheckResult, type UrlSafetyConfig, type UrlSafetyMetrics, type UrlSafetyWorkspaceSnapshot, type UrlSafetyCheckRow, type UrlSafetyHealthAuditReport, type UrlSafetyMetricsReport, type UrlSafetyGroupBy, type UrlSafetySortBy, type UrlSafetySortDirection, type UrlSafetyGroupedLane, type UrlSafetyDslQueryFilter, type UrlSafetyBulkMutationResult, type IBroccoliUrlSafetySubstrate } from "../../../core/contracts/url-safety.contracts.js";
export declare class BroccoliUrlSafetySubstrate implements IBroccoliUrlSafetySubstrate {
    private readonly checks;
    private readonly audits;
    private config;
    private readonly undoStack;
    private readonly redoStack;
    private totalChecks;
    private allowedCount;
    private blockedMetadataCount;
    private blockedPrivateCount;
    private blockedLoopbackCount;
    private blockedCustomCount;
    private invalidUrlCount;
    private lastCheckTimestamp?;
    recordCheck(rowInput: Omit<UrlSafetyCheckRow, "checkId"> | UrlSafetyCheckResult): UrlSafetyCheckRow;
    getCheck(checkId: string): UrlSafetyCheckRow | null;
    getRecentChecks(limit?: number): UrlSafetyCheckRow[];
    getAllChecks(): UrlSafetyCheckRow[];
    getBlockedLedger(): readonly UrlSafetyCheckResult[];
    getConfig(): UrlSafetyConfig;
    updateConfig(updates: Partial<UrlSafetyConfig>): UrlSafetyConfig;
    addCustomBlockedHost(host: string): void;
    addCustomAllowedHost(host: string): void;
    isCustomBlocked(host: string): boolean;
    isCustomAllowed(host: string): boolean;
    getCustomBlockedHosts(): readonly string[];
    getCustomAllowedHosts(): readonly string[];
    getMetrics(): UrlSafetyMetrics;
    getMetricsReport(): UrlSafetyMetricsReport;
    auditHealth(): UrlSafetyHealthAuditReport;
    getGroupedChecks(groupBy: UrlSafetyGroupBy, sortBy?: UrlSafetySortBy, sortDirection?: UrlSafetySortDirection): UrlSafetyGroupedLane[];
    queryChecksDsl(dslQuery: string | UrlSafetyDslQueryFilter): UrlSafetyCheckRow[];
    bulkPurgeChecks(checkIds: string[]): UrlSafetyBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    createSnapshot(snapshotId: string, frameNumber?: number): UrlSafetyWorkspaceSnapshot;
    restoreSnapshot(snapshot: UrlSafetyWorkspaceSnapshot): void;
    clear(): void;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
}
