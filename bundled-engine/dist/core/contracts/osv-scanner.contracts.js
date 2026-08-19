/**
 * osv-scanner.contracts.ts
 *
 * Core contracts, interfaces, and invariants for
 * Open Source Vulnerability (OSV) Malware Scanner & Package Ecosystem Firewall
 * (Phase 128 / ADR-104 / Target #81).
 */
export const DEFAULT_OSV_SCANNER_CONFIG = {
    osvEndpoint: "https://api.osv.dev/v1/query",
    cacheTtlMs: 3600000, // 1 hour
    maxCacheEntries: 256,
    blockMalwareOnly: true,
    failOpen: true,
    timeoutMs: 10000,
};
