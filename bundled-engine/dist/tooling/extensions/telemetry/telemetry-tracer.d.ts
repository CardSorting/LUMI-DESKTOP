import { BroccoliExecutionTraceRecorder } from "./broccolidb-execution-trace.js";
export interface ActiveSpan {
    name: string;
    startTime: number;
    attributes: Record<string, unknown>;
    events: Array<{
        name: string;
        timestamp: number;
        attributes?: Record<string, unknown>;
    }>;
    status: "ok" | "error";
}
/**
 * TelemetryTracer.
 * Absorbed from packages/telemetry (Pass 19 / ADR-012).
 *
 * Provides OpenTelemetry-compatible tracing spans, microsecond timing metrics,
 * and span attribute tagging for agent frame ticks.
 */
export declare class TelemetryTracer {
    private readonly activeSpans;
    readonly traceRecorder: BroccoliExecutionTraceRecorder;
    startSpan<T>(spanName: string, callback: (span: ActiveSpan) => Promise<T> | T, initialAttributes?: Record<string, unknown>): Promise<T>;
    addEvent(span: ActiveSpan, name: string, attributes?: Record<string, unknown>): void;
    getCompletedSpans(): readonly ActiveSpan[];
}
