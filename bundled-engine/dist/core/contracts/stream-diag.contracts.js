/**
 * stream-diag.contracts.ts
 *
 * Core contracts, interfaces, and invariants for LLM Stream Diagnostics,
 * Upstream Edge Forensic Header Capture & Exception Chain Breadcrumbs
 * (Phase 130 / ADR-106 / Target #63).
 */
export const STREAM_DIAG_DEFAULT_HEADERS = [
    "cf-ray",
    "cf-cache-status",
    "x-openrouter-provider",
    "x-openrouter-model",
    "x-openrouter-id",
    "x-request-id",
    "x-vercel-id",
    "via",
    "server",
    "x-forwarded-for",
];
export const DEFAULT_STREAM_DIAG_CONFIG = {
    monitoredHeaders: [...STREAM_DIAG_DEFAULT_HEADERS],
    maxTrackedAttempts: 100,
    maxDropEvents: 50,
    maxExceptionDepth: 4,
    maxHeaderValueLength: 120,
};
