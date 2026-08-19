/**
 * deadline.contracts.ts
 *
 * Core contracts, interfaces, and invariants for
 * Unified Deadline Engine, Bounded Execution & Emergency Stop Governance
 * (Phase 125 / ADR-101 / Target #58).
 */
export const MAX_SAFE_TIMEOUT_MS = 31_536_000_000; // 365 days
export const DEFAULT_DEADLINE_CONFIG = {
    defaultTimeoutMs: 30000,
    maxSafeTimeoutMs: MAX_SAFE_TIMEOUT_MS,
    enforceEstopOnNewWork: true,
    sentinelFilename: "ESTOP",
    maxConcurrentLeases: 1000,
    defaultPriority: 5,
};
