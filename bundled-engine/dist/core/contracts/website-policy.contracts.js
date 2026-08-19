/**
 * website-policy.contracts.ts
 *
 * Core contracts, data types, and invariants for
 * Website Access Policy Engine, Domain Wildcard Matching & URL Access Governance
 * (Phase 120 / ADR-096 / Target #53).
 */
export const DEFAULT_WEBSITE_POLICY_CONFIG = {
    enabled: true,
    domains: [],
    sharedFiles: [],
    cacheTtlMs: 30000,
};
