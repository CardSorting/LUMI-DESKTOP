/**
 * stream-diag-supervisor.ts
 *
 * Master supervisor coordinating LLM stream lifecycle metrics, upstream header capture,
 * structured retry diagnostics, and subagent attribution (Phase 130 / ADR-106 / Target #63).
 */
import { performance } from "node:perf_hooks";
export class StreamDiagSupervisor {
    substrate;
    engine;
    constructor(substrate, engine) {
        this.substrate = substrate;
        this.engine = engine;
    }
    configure(config) {
        this.substrate.setConfig(config);
    }
    getConfig() {
        return this.substrate.getConfig();
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    getRecentAttempts() {
        return this.substrate.getAllAttempts();
    }
    getDropEvents() {
        return this.substrate.getDropEvents();
    }
    /**
     * Initializes a new streaming attempt for an LLM request.
     */
    startAttempt(provider, model, options = {}) {
        const attemptId = `stream-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        const attempt = {
            attemptId,
            provider,
            model,
            startedAt: performance.now(),
            chunks: 0,
            bytes: 0,
            headers: {},
            elapsedMs: 0,
            subagentId: options.subagentId,
            delegateDepth: options.delegateDepth || 0,
            midToolCall: options.midToolCall || false,
            status: "streaming",
        };
        this.substrate.recordAttempt(attempt);
        return attempt;
    }
    /**
     * Captures upstream headers and HTTP status at stream open.
     */
    captureResponse(attemptId, httpStatus, headers = {}) {
        const attempt = this.substrate.getAttempt(attemptId);
        if (!attempt)
            return;
        const config = this.substrate.getConfig();
        const captured = this.engine.captureUpstreamHeaders(headers, config);
        attempt.httpStatus = httpStatus;
        attempt.headers = captured;
        this.substrate.recordAttempt(attempt);
    }
    /**
     * Records an incoming streaming chunk.
     */
    recordChunk(attemptId, chunkBytes) {
        const attempt = this.substrate.getAttempt(attemptId);
        if (!attempt)
            return;
        const now = performance.now();
        if (attempt.firstChunkAt === undefined) {
            attempt.firstChunkAt = now;
            attempt.ttfbMs = Math.max(0, now - attempt.startedAt);
        }
        attempt.chunks++;
        attempt.bytes += chunkBytes;
        attempt.elapsedMs = Math.max(0, now - attempt.startedAt);
        this.substrate.recordAttempt(attempt);
    }
    /**
     * Records a stream drop and retry event.
     */
    recordDropAndRetry(attemptId, error, attemptNum, maxAttempts) {
        const attempt = this.substrate.getAttempt(attemptId);
        if (!attempt)
            return undefined;
        attempt.elapsedMs = Math.max(0, performance.now() - attempt.startedAt);
        attempt.status = "retrying";
        attempt.errorSummary = error?.message || String(error);
        attempt.exceptionChain = this.engine.flattenExceptionChain(error);
        const event = this.engine.createDropEvent(attempt, error, attemptNum, maxAttempts);
        this.substrate.recordDropEvent(event);
        this.substrate.recordAttempt(attempt);
        return event;
    }
    /**
     * Marks a stream attempt as cleanly completed.
     */
    completeAttempt(attemptId) {
        const attempt = this.substrate.getAttempt(attemptId);
        if (!attempt)
            return;
        attempt.elapsedMs = Math.max(0, performance.now() - attempt.startedAt);
        attempt.status = "completed";
        this.substrate.recordAttempt(attempt);
        this.substrate.recordStreamSuccess(attempt.bytes, attempt.chunks, attempt.ttfbMs, attempt.elapsedMs);
    }
}
