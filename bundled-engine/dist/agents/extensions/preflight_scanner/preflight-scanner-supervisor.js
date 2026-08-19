/**
 * preflight-scanner-supervisor.ts
 *
 * Master supervisor coordinating pre-execution command scanning, policy enforcement,
 * fail-open circuit breakers, and binary supply-chain verification (Phase 113 / ADR-089 / Target #79).
 */
export class PreflightScannerSupervisor {
    substrate;
    scanner;
    constructor(substrate, scanner) {
        this.substrate = substrate;
        this.scanner = scanner;
    }
    getSubstrate() {
        return this.substrate;
    }
    getScanner() {
        return this.scanner;
    }
    /**
     * Scan a shell command string prior to execution.
     */
    scanCommand(command) {
        const policy = this.substrate.getPolicy();
        // 1. Check Circuit Breaker
        if (this.substrate.isCircuitBreakerTripped()) {
            if (policy.failOpen) {
                const fallbackResult = {
                    command,
                    verdict: "allow",
                    exitCode: 0,
                    findings: [],
                    scanDurationMs: 0.01,
                    policyDecision: "fail_open_fallback",
                };
                this.substrate.recordScan(fallbackResult);
                return fallbackResult;
            }
            else {
                const blockedResult = {
                    command,
                    verdict: "block",
                    exitCode: 1,
                    findings: [
                        {
                            category: "pipe_to_interpreter",
                            severity: "critical",
                            description: "Preflight security scanner circuit breaker is tripped and policy is fail-closed",
                            matchedPattern: "circuit_breaker_tripped",
                            remediation: "Inspect scanner health and call preflight_reset_circuit_breaker to clear.",
                        },
                    ],
                    scanDurationMs: 0.01,
                    policyDecision: "blocked",
                };
                this.substrate.recordScan(blockedResult);
                return blockedResult;
            }
        }
        // 2. Perform Threat Scan
        try {
            const result = this.scanner.scanCommand(command, policy);
            this.substrate.recordScan(result);
            this.substrate.recordScannerSuccess();
            return result;
        }
        catch {
            this.substrate.recordScannerFailure();
            if (policy.failOpen) {
                const errFallback = {
                    command,
                    verdict: "allow",
                    exitCode: 0,
                    findings: [],
                    scanDurationMs: 0.01,
                    policyDecision: "fail_open_fallback",
                };
                this.substrate.recordScan(errFallback);
                return errFallback;
            }
            else {
                const errBlocked = {
                    command,
                    verdict: "block",
                    exitCode: 1,
                    findings: [
                        {
                            category: "pipe_to_interpreter",
                            severity: "critical",
                            description: "Preflight scanner operational failure and policy is fail-closed",
                            matchedPattern: "scanner_error",
                            remediation: "Inspect error log or set failOpen to true.",
                        },
                    ],
                    scanDurationMs: 0.01,
                    policyDecision: "blocked",
                };
                this.substrate.recordScan(errBlocked);
                return errBlocked;
            }
        }
    }
    /**
     * Verify supply-chain binary provenance and Cosign workflow signatures.
     */
    verifyBinaryProvenance(params) {
        return this.scanner.verifySupplyChainProvenance(params);
    }
    /**
     * Configure security policy.
     */
    configurePolicy(policy) {
        this.substrate.setPolicy(policy);
        return this.substrate.getPolicy();
    }
    /**
     * Get active security policy.
     */
    getPolicy() {
        return this.substrate.getPolicy();
    }
    /**
     * Get security scanner status & metrics.
     */
    getSecurityStatus() {
        const policy = this.substrate.getPolicy();
        const metrics = this.substrate.getMetrics();
        const recentScans = this.substrate.getRecentScans(5);
        return {
            policy,
            metrics,
            circuitBreakerTripped: this.substrate.isCircuitBreakerTripped(),
            recentScans,
        };
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    getMetricsReport() {
        return this.substrate.getMetricsReport();
    }
    auditHealth() {
        return this.substrate.auditHealth();
    }
    /**
     * Reset circuit breaker.
     */
    resetCircuitBreaker() {
        this.substrate.resetCircuitBreaker();
    }
    /**
     * Get recent scan history.
     */
    getScanHistory(limit = 20) {
        return this.substrate.getRecentScans(limit);
    }
    getGroupedScans(groupBy, sortBy, direction) {
        return this.substrate.getGroupedScans(groupBy, sortBy, direction);
    }
    queryDsl(query) {
        return this.substrate.queryScansDsl(query);
    }
    bulkPurge(ids) {
        return this.substrate.bulkPurgeScans(ids);
    }
    undo() {
        return this.substrate.undo();
    }
    redo() {
        return this.substrate.redo();
    }
    exportHtml() {
        return this.substrate.exportInteractiveHtmlView();
    }
    exportMarkdown() {
        return this.substrate.exportMarkdownReport();
    }
    exportCsv() {
        return this.substrate.exportCsvReport();
    }
}
