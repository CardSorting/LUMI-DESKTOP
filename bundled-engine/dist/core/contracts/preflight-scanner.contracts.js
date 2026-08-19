/**
 * preflight-scanner.contracts.ts
 *
 * Core contracts, interfaces, enums, and types for Pre-Exec Security Scanner,
 * Supply-Chain Provenance Verification & Pre-Flight Threat Gate (Phase 113 / ADR-089 / Target #79).
 */
export const DEFAULT_PREFLIGHT_SECURITY_POLICY = {
    enabled: true,
    failOpen: false,
    timeoutMs: 250,
    circuitBreakerLimit: 5,
    blockedCategories: [
        "pipe_to_interpreter",
        "base64_execution",
        "dangerous_permission",
        "terminal_injection",
        "credential_scraping",
        "suspicious_downloader",
        "homograph_url",
    ],
};
