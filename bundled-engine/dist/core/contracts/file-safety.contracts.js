/**
 * file-safety.contracts.ts
 *
 * Core contracts, interfaces, and invariants for
 * File Safety Mutation Guards, Sensitive Path Firewall & Safe Root Governance
 * (Phase 126 / ADR-102 / Target #59).
 */
export const DEFAULT_FILE_SAFETY_CONFIG = {
    enforceSafeRoots: false,
    safeRoots: [],
    allowHiddenDotfiles: true,
    customDeniedPaths: [],
    customDeniedPrefixes: [],
};
