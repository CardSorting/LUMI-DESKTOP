/**
 * prompt-cache.contracts.ts
 *
 * Core data contracts for Deterministic Byte-Stable Prompt Cache Boundary,
 * Progressive System Envelope & Reasoning Sanitizer Subsystem (Phase 93 / ADR-045 / Target #82).
 */
export const DEFAULT_PROMPT_CACHE_CONFIG = {
    minBreakpointTokens: 1024,
    maxBreakpoints: 4,
    enableReasoningSanitization: true,
    bytePrefixThreshold: 4096,
};
