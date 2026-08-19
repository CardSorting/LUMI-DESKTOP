import { BroccoliExecutionTraceRecorder } from "./broccolidb-execution-trace.js";
/**
 * TelemetryTracer.
 * Absorbed from packages/telemetry (Pass 19 / ADR-012).
 *
 * Provides OpenTelemetry-compatible tracing spans, microsecond timing metrics,
 * and span attribute tagging for agent frame ticks.
 */
export class TelemetryTracer {
    activeSpans = [];
    traceRecorder = new BroccoliExecutionTraceRecorder();
    async startSpan(spanName, callback, initialAttributes = {}) {
        const span = {
            name: spanName,
            startTime: performance.now(),
            attributes: { ...initialAttributes },
            events: [],
            status: "ok",
        };
        this.activeSpans.push(span);
        try {
            const result = await callback(span);
            return result;
        }
        catch (err) {
            span.status = "error";
            span.attributes["error.message"] = String(err);
            throw err;
        }
    }
    addEvent(span, name, attributes) {
        span.events.push({
            name,
            timestamp: performance.now(),
            attributes,
        });
    }
    getCompletedSpans() {
        return this.activeSpans;
    }
}
