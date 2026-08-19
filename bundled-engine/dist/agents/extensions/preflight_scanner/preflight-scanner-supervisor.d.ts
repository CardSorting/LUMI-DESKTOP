/**
 * preflight-scanner-supervisor.ts
 *
 * Master supervisor coordinating pre-execution command scanning, policy enforcement,
 * fail-open circuit breakers, and binary supply-chain verification (Phase 113 / ADR-089 / Target #79).
 */
import type { BroccoliPreflightSubstrate } from "../../../sessions/extensions/preflight_scanner/broccoli-preflight-substrate.js";
import type { DeterministicPreflightScanner } from "./deterministic-preflight-scanner.js";
import type { PreflightDslQueryFilter, PreflightGroupBy, PreflightHealthAuditReport, PreflightMetrics, PreflightMetricsReport, PreflightScanResult, PreflightScanResultRow, PreflightSecurityPolicy, PreflightSortBy, PreflightSortDirection, SupplyChainVerificationResult } from "../../../core/contracts/preflight-scanner.contracts.js";
export declare class PreflightScannerSupervisor {
    private readonly substrate;
    private readonly scanner;
    constructor(substrate: BroccoliPreflightSubstrate, scanner: DeterministicPreflightScanner);
    getSubstrate(): BroccoliPreflightSubstrate;
    getScanner(): DeterministicPreflightScanner;
    /**
     * Scan a shell command string prior to execution.
     */
    scanCommand(command: string): PreflightScanResult;
    /**
     * Verify supply-chain binary provenance and Cosign workflow signatures.
     */
    verifyBinaryProvenance(params: {
        binaryPath: string;
        content: string | Buffer;
        expectedSha256: string;
        cosignIssuer?: string;
        cosignIdentity?: string;
        allowedRepoPrefix?: string;
    }): SupplyChainVerificationResult;
    /**
     * Configure security policy.
     */
    configurePolicy(policy: Partial<PreflightSecurityPolicy>): PreflightSecurityPolicy;
    /**
     * Get active security policy.
     */
    getPolicy(): PreflightSecurityPolicy;
    /**
     * Get security scanner status & metrics.
     */
    getSecurityStatus(): {
        policy: PreflightSecurityPolicy;
        metrics: PreflightMetrics;
        circuitBreakerTripped: boolean;
        recentScans: readonly PreflightScanResult[];
    };
    getMetrics(): PreflightMetrics;
    getMetricsReport(): PreflightMetricsReport;
    auditHealth(): PreflightHealthAuditReport;
    /**
     * Reset circuit breaker.
     */
    resetCircuitBreaker(): void;
    /**
     * Get recent scan history.
     */
    getScanHistory(limit?: number): readonly PreflightScanResult[];
    getGroupedScans(groupBy?: PreflightGroupBy, sortBy?: PreflightSortBy, direction?: PreflightSortDirection): readonly import("../../../core/contracts/preflight-scanner.contracts.js").PreflightGroupedLane[];
    queryDsl(query: PreflightDslQueryFilter | string): readonly PreflightScanResultRow[];
    bulkPurge(ids: readonly string[]): import("../../../core/contracts/preflight-scanner.contracts.js").PreflightBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
}
