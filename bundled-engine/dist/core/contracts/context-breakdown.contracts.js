/**
 * context-breakdown.contracts.ts
 *
 * Core contracts, interfaces, and invariants for
 * Context Window Token Composition Breakdown & Category Metering
 * (Phase 127 / ADR-103 / Target #60).
 */
export const DEFAULT_CONTEXT_BREAKDOWN_CONFIG = {
    defaultContextLimit: 128000,
    compressionThresholdPercent: 80,
    tokenEstimationMultiplier: 0.25, // roughly 4 chars per token
};
