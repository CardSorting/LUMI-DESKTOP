/**
 * url-safety-supervisor.ts
 *
 * Master supervisor coordinating SSRF firewall checks, URL normalization,
 * in-memory telemetry, custom security rules, SLA health audits, and multi-format exporters
 * (Phase 118 / ADR-094 / Target #87).
 */
import type { BroccoliUrlSafetySubstrate } from "../../../sessions/extensions/url_safety/broccoli-url-safety-substrate.js";
import type { DeterministicUrlSafety } from "./deterministic-url-safety.js";
import type { IpAddressCategory, UrlSafetyCheckResult, UrlSafetyCheckRow, UrlSafetyConfig, UrlSafetyMetrics, UrlSafetyMetricsReport, UrlSafetyHealthAuditReport, UrlSafetyGroupBy, UrlSafetySortBy, UrlSafetySortDirection, UrlSafetyGroupedLane, UrlSafetyDslQueryFilter, UrlSafetyBulkMutationResult } from "../../../core/contracts/url-safety.contracts.js";
export declare class UrlSafetySupervisor {
    private readonly substrate;
    private readonly urlSafety;
    constructor(substrate: BroccoliUrlSafetySubstrate, urlSafety: DeterministicUrlSafety, config?: Partial<UrlSafetyConfig>);
    /**
     * Evaluates URL safety, records the result in substrate, and returns verdict.
     */
    checkUrl(url: string, overrides?: Partial<UrlSafetyConfig>): UrlSafetyCheckResult;
    normalizeUrl(url: string): string;
    classifyIp(ip: string): IpAddressCategory;
    parseAlternativeIp(host: string): string | null;
    addCustomBlockedHost(host: string): void;
    addCustomAllowedHost(host: string): void;
    isCustomBlocked(host: string): boolean;
    isCustomAllowed(host: string): boolean;
    getBlockedLedger(): readonly UrlSafetyCheckResult[];
    getRecentChecks(limit?: number): UrlSafetyCheckRow[];
    getAllChecks(): UrlSafetyCheckRow[];
    getMetrics(): UrlSafetyMetrics;
    getMetricsReport(): UrlSafetyMetricsReport;
    auditHealth(): UrlSafetyHealthAuditReport;
    getGroupedChecks(groupBy: UrlSafetyGroupBy, sortBy?: UrlSafetySortBy, sortDirection?: UrlSafetySortDirection): UrlSafetyGroupedLane[];
    queryChecksDsl(dslQuery: string | UrlSafetyDslQueryFilter): UrlSafetyCheckRow[];
    bulkPurgeChecks(checkIds: string[]): UrlSafetyBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    setConfig(config: Partial<UrlSafetyConfig>): UrlSafetyConfig;
    getConfig(): UrlSafetyConfig;
    formatCheckResult(result: UrlSafetyCheckResult): string;
    formatUrlSafetyMetrics(metrics: UrlSafetyMetrics): string;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
    clear(): void;
}
