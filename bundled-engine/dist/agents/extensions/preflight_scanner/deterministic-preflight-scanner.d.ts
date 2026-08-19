/**
 * deterministic-preflight-scanner.ts
 *
 * High-speed deterministic regex & AST threat pattern scanner, homograph URL analyzer,
 * terminal escape sanitizer, and Cosign supply-chain provenance verifier
 * (Phase 113 / ADR-089 / Target #46).
 */
import type { PreflightThreatFinding, PreflightScanResult, PreflightSecurityPolicy, SupplyChainVerificationResult } from "../../../core/contracts/preflight-scanner.contracts.js";
export declare class DeterministicPreflightScanner {
    private static readonly PIPE_TO_INTERPRETER_REGEX;
    private static readonly BASE64_EXECUTION_REGEX;
    private static readonly DANGEROUS_PERMISSION_REGEX;
    private static readonly TERMINAL_INJECTION_REGEX;
    private static readonly CREDENTIAL_SCRAPING_REGEX;
    private static readonly SUSPICIOUS_DOWNLOADER_REGEX;
    private static readonly CYRILLIC_HOMOGRAPH_REGEX;
    /**
     * Scan command string for threats.
     */
    scanCommand(command: string, policy: PreflightSecurityPolicy): PreflightScanResult;
    /**
     * Detect Cyrillic homograph characters in URLs.
     */
    detectHomographUrl(command: string): boolean;
    /**
     * Compute SHA-256 checksum.
     */
    computeSha256(content: string | Buffer): string;
    /**
     * Verify binary supply-chain provenance (SHA-256 and Cosign workflow identity).
     */
    verifySupplyChainProvenance(params: {
        binaryPath: string;
        content: string | Buffer;
        expectedSha256: string;
        cosignIssuer?: string;
        cosignIdentity?: string;
        allowedRepoPrefix?: string;
    }): SupplyChainVerificationResult;
    formatScanResult(result: PreflightScanResult): string;
    formatThreatFinding(finding: PreflightThreatFinding): string;
}
