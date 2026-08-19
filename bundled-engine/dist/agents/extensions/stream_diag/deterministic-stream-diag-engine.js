/**
 * deterministic-stream-diag-engine.ts
 *
 * Pure TypeScript Exception Cause Chain Flattener, Upstream Header Extractor,
 * TTFB & Latency Metrics Calculator & Diagnostic Formatter (Phase 130 / ADR-106 / Target #63).
 */
export class DeterministicStreamDiagEngine {
    /**
     * Unwraps and flattens an exception cause chain into a compact one-liner:
     * "APIConnectionError(Failed) <- ConnectError(Connection reset by peer)".
     */
    flattenExceptionChain(error, maxDepth = 4) {
        if (!error)
            return "UnknownError";
        const seen = [];
        let link = error;
        const parts = [];
        while (link && seen.length < maxDepth) {
            if (seen.includes(link)) {
                break;
            }
            seen.push(link);
            const errName = link.name || link.constructor?.name || "Error";
            const errMsg = link.message || String(link);
            const cleanMsg = errMsg.replace(/\s+/g, " ").trim();
            const truncated = cleanMsg.length > 140 ? `${cleanMsg.slice(0, 140)}…` : cleanMsg;
            parts.push(truncated && truncated !== errName ? `${errName}(${truncated})` : errName);
            const nextCause = link.cause;
            if (!nextCause || nextCause === link) {
                break;
            }
            link = nextCause;
        }
        return parts.length > 0 ? parts.join(" <- ") : "Error";
    }
    /**
     * Captures tracked upstream diagnostic headers from an HTTP response or headers map.
     */
    captureUpstreamHeaders(headers, config) {
        const result = {};
        if (!headers)
            return result;
        const lowerMap = new Map();
        for (const [k, v] of Object.entries(headers)) {
            if (v !== undefined) {
                lowerMap.set(k.toLowerCase(), Array.isArray(v) ? v.join(", ") : String(v));
            }
        }
        for (const targetName of config.monitoredHeaders) {
            const val = lowerMap.get(targetName.toLowerCase());
            if (val) {
                result[targetName] = val.slice(0, config.maxHeaderValueLength);
            }
        }
        return result;
    }
    /**
     * Composes a compact user-facing status message for stream drop & retries.
     */
    formatUserFacingDropMessage(provider, error, attempt, maxAttempts, elapsedMs, midToolCall, subagentId) {
        const prefix = subagentId ? `[subagent:${subagentId}] ` : "";
        const kind = midToolCall ? "mid tool-call" : "stream";
        const errName = error?.name || "Error";
        const elapsedSec = (elapsedMs / 1000).toFixed(1);
        const timingStr = elapsedMs > 0 ? ` after ${elapsedSec}s` : "";
        return `${prefix}Stream drop ${kind} (${provider}, ${errName}${timingStr}) — retrying (${attempt}/${maxAttempts})…`;
    }
    /**
     * Generates a structured drop event payload.
     */
    createDropEvent(attempt, error, attemptNum, maxAttempts) {
        const errorSummary = error?.message || String(error);
        const exceptionChain = this.flattenExceptionChain(error);
        const userFacingMessage = this.formatUserFacingDropMessage(attempt.provider, error, attemptNum, maxAttempts, attempt.elapsedMs, attempt.midToolCall, attempt.subagentId);
        return {
            eventId: `drop-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            attemptId: attempt.attemptId,
            timestamp: Date.now(),
            kind: attempt.midToolCall ? "drop mid tool-call" : "drop",
            provider: attempt.provider,
            model: attempt.model,
            attempt: attemptNum,
            maxAttempts,
            subagentId: attempt.subagentId,
            delegateDepth: attempt.delegateDepth,
            httpStatus: attempt.httpStatus,
            bytes: attempt.bytes,
            chunks: attempt.chunks,
            elapsedMs: attempt.elapsedMs,
            ttfbMs: attempt.ttfbMs,
            upstreamHeaders: { ...attempt.headers },
            errorSummary,
            exceptionChain,
            userFacingMessage,
        };
    }
}
