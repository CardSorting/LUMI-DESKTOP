/**
 * stream-diag-supervisor.ts
 *
 * Master supervisor coordinating LLM stream lifecycle metrics, upstream header capture,
 * structured retry diagnostics, and subagent attribution (Phase 130 / ADR-106 / Target #63).
 */
import type { BroccoliStreamDiagSubstrate } from "../../../sessions/extensions/stream_diag/broccoli-stream-diag-substrate.js";
import type { DeterministicStreamDiagEngine } from "./deterministic-stream-diag-engine.js";
import type { StreamDiagConfig, StreamDiagnosticAttempt, StreamDiagMetrics, StreamDropEvent } from "../../../core/contracts/stream-diag.contracts.js";
export interface StartStreamAttemptOptions {
    subagentId?: string;
    delegateDepth?: number;
    midToolCall?: boolean;
}
export declare class StreamDiagSupervisor {
    private readonly substrate;
    private readonly engine;
    constructor(substrate: BroccoliStreamDiagSubstrate, engine: DeterministicStreamDiagEngine);
    configure(config: Partial<StreamDiagConfig>): void;
    getConfig(): StreamDiagConfig;
    getMetrics(): StreamDiagMetrics;
    getRecentAttempts(): StreamDiagnosticAttempt[];
    getDropEvents(): StreamDropEvent[];
    /**
     * Initializes a new streaming attempt for an LLM request.
     */
    startAttempt(provider: string, model: string, options?: StartStreamAttemptOptions): StreamDiagnosticAttempt;
    /**
     * Captures upstream headers and HTTP status at stream open.
     */
    captureResponse(attemptId: string, httpStatus: number | undefined, headers?: Record<string, string | string[] | undefined>): void;
    /**
     * Records an incoming streaming chunk.
     */
    recordChunk(attemptId: string, chunkBytes: number): void;
    /**
     * Records a stream drop and retry event.
     */
    recordDropAndRetry(attemptId: string, error: unknown, attemptNum: number, maxAttempts: number): StreamDropEvent | undefined;
    /**
     * Marks a stream attempt as cleanly completed.
     */
    completeAttempt(attemptId: string): void;
}
