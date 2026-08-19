/**
 * deterministic-stream-diag-engine.ts
 *
 * Pure TypeScript Exception Cause Chain Flattener, Upstream Header Extractor,
 * TTFB & Latency Metrics Calculator & Diagnostic Formatter (Phase 130 / ADR-106 / Target #63).
 */
import type { StreamDiagConfig, StreamDiagnosticAttempt, StreamDropEvent } from "../../../core/contracts/stream-diag.contracts.js";
export declare class DeterministicStreamDiagEngine {
    /**
     * Unwraps and flattens an exception cause chain into a compact one-liner:
     * "APIConnectionError(Failed) <- ConnectError(Connection reset by peer)".
     */
    flattenExceptionChain(error: unknown, maxDepth?: number): string;
    /**
     * Captures tracked upstream diagnostic headers from an HTTP response or headers map.
     */
    captureUpstreamHeaders(headers: Record<string, string | string[] | undefined>, config: StreamDiagConfig): Record<string, string>;
    /**
     * Composes a compact user-facing status message for stream drop & retries.
     */
    formatUserFacingDropMessage(provider: string, error: unknown, attempt: number, maxAttempts: number, elapsedMs: number, midToolCall: boolean, subagentId?: string): string;
    /**
     * Generates a structured drop event payload.
     */
    createDropEvent(attempt: StreamDiagnosticAttempt, error: unknown, attemptNum: number, maxAttempts: number): StreamDropEvent;
}
