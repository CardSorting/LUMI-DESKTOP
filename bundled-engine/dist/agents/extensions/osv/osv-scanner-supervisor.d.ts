/**
 * osv-scanner-supervisor.ts
 *
 * Master supervisor coordinating command pre-flight evaluation, OSV query caching,
 * malware advisory blocking, and fail-open fault tolerance (Phase 128 / ADR-104 / Target #81).
 */
import type { BroccoliOsvSubstrate } from "../../../sessions/extensions/osv/broccoli-osv-substrate.js";
import type { DeterministicOsvParser } from "./deterministic-osv-parser.js";
import type { OsvAdvisory, OsvDslQueryFilter, OsvGroupBy, OsvGroupedLane, OsvHealthAuditReport, OsvMetricsReport, OsvScannerConfig, OsvScannerMetrics, OsvScanResult, OsvScanResultRow, OsvSortBy, OsvSortDirection, ParsedPackageTarget } from "../../../core/contracts/osv-scanner.contracts.js";
export declare class OsvScannerSupervisor {
    private readonly substrate;
    private readonly parser;
    private customQueryFn?;
    constructor(substrate: BroccoliOsvSubstrate, parser: DeterministicOsvParser, customQueryFn?: (pkg: ParsedPackageTarget) => Promise<OsvAdvisory[]>);
    getSubstrate(): BroccoliOsvSubstrate;
    getParser(): DeterministicOsvParser;
    setQueryFunction(fn?: (pkg: ParsedPackageTarget) => Promise<OsvAdvisory[]>): void;
    configure(config: Partial<OsvScannerConfig>): void;
    getConfig(): OsvScannerConfig;
    addCustomBlockedPackage(pkg: ParsedPackageTarget): void;
    isCustomBlocked(pkg: ParsedPackageTarget): boolean;
    clearCache(): void;
    getMetrics(): OsvScannerMetrics;
    getMetricsReport(): OsvMetricsReport;
    auditHealth(): OsvHealthAuditReport;
    /**
     * Scans a target package against the OSV advisory database or in-memory cache.
     */
    scanPackage(pkg: ParsedPackageTarget): Promise<OsvScanResult>;
    /**
     * Pre-flight checks a command line string for malicious packages.
     */
    checkCommand(command: string, args?: string[]): Promise<OsvScanResult | undefined>;
    getGroupedScans(groupBy?: OsvGroupBy, sortBy?: OsvSortBy, direction?: OsvSortDirection): readonly OsvGroupedLane[];
    queryDsl(query: OsvDslQueryFilter | string): readonly OsvScanResultRow[];
    bulkPurge(ids: readonly string[]): import("../../../core/contracts/osv-scanner.contracts.js").OsvBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
}
