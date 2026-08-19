/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 145: Zero-Dependency Broccoli Execution Trace Recorder
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/orchestration/ExecutionTrace.ts).
 * In-memory telemetry execution trace event stream recorder emitting structured execution events,
 * with ring-buffer FIFO auto-truncation and session ID filtering. Zero external npm dependencies.
 */
export type ExecutionTraceEventKind = "execution_started" | "execution_completed" | "execution_failed" | "verification_started" | "verification_completed" | "rollback_started" | "rollback_completed" | "step_applied" | "step_skipped";
export interface ExecutionTraceEvent {
    eventId: string;
    sessionId: string;
    correlationId?: string;
    intentId?: string;
    kind: ExecutionTraceEventKind;
    timestamp: number;
    detail: Record<string, unknown>;
}
export declare class BroccoliExecutionTraceRecorder {
    private readonly events;
    private readonly maxEvents;
    constructor(maxEvents?: number);
    /**
     * Emits a new execution trace event to the ring buffer.
     */
    emit(sessionId: string, kind: ExecutionTraceEventKind, detail?: Record<string, unknown>, options?: {
        correlationId?: string;
        intentId?: string;
    }): ExecutionTraceEvent;
    /**
     * Retrieves events filtered by session ID.
     */
    getEvents(sessionId?: string): ExecutionTraceEvent[];
    /**
     * Clears all recorded execution trace events.
     */
    clear(): void;
}
