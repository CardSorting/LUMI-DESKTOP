/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 145: Zero-Dependency Broccoli Execution Trace Recorder
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/orchestration/ExecutionTrace.ts).
 * In-memory telemetry execution trace event stream recorder emitting structured execution events,
 * with ring-buffer FIFO auto-truncation and session ID filtering. Zero external npm dependencies.
 */
import { randomUUID } from "node:crypto";
export class BroccoliExecutionTraceRecorder {
    events = [];
    maxEvents;
    constructor(maxEvents = 500) {
        this.maxEvents = maxEvents;
    }
    /**
     * Emits a new execution trace event to the ring buffer.
     */
    emit(sessionId, kind, detail = {}, options = {}) {
        const event = {
            eventId: randomUUID(),
            sessionId,
            correlationId: options.correlationId,
            intentId: options.intentId,
            kind,
            timestamp: Date.now(),
            detail,
        };
        this.events.push(event);
        if (this.events.length > this.maxEvents) {
            this.events.shift();
        }
        return event;
    }
    /**
     * Retrieves events filtered by session ID.
     */
    getEvents(sessionId) {
        if (!sessionId)
            return [...this.events];
        return this.events.filter((e) => e.sessionId === sessionId);
    }
    /**
     * Clears all recorded execution trace events.
     */
    clear() {
        this.events.length = 0;
    }
}
