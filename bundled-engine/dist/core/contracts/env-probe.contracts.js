/**
 * env-probe.contracts.ts
 *
 * Core contracts, interfaces, and invariants for Toolchain Environment Diagnostic Prober,
 * Prompt Hint Generator & Non-Blocking Substrate Subsystem (Phase 134 / ADR-110 / Target #67).
 */
export const DEFAULT_ENV_PROBE_CONFIG = {
    enabled: true,
    probeTimeoutMs: 500,
    skipRemoteBackends: true,
    detectPython: true,
    detectNode: true,
    detectRust: true,
};
