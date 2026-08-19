/**
 * deterministic-otlp-engine.ts
 *
 * Deterministic calculation engine for OpenTelemetry (OTLP) Distributed Tracing (Phase 98 / ADR-128).
 * Handles W3C traceparent formatting/parsing, visual ASCII trace waterfalls, proportional flame graphs,
 * automated bottleneck diagnostics, and standardized OTLP JSON payload serialization.
 */
import type { OtlpBottleneckReport, OtlpFlameGraphSegment, OtlpSpan, W3CTraceContext } from "../../../core/contracts/otlp.contracts.js";
export declare class DeterministicOtlpEngine {
    /**
     * Generates a valid W3C TraceContext traceparent string and structured object.
     * Format: version-traceId-parentSpanId-traceFlags (e.g. 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01)
     */
    generateW3CTraceContext(parentContext?: W3CTraceContext): W3CTraceContext;
    /**
     * Parses standard W3C traceparent header.
     */
    parseW3CTraceparent(header: string): W3CTraceContext | undefined;
    /**
     * Compiles an intuitive ASCII waterfall timeline diagram mirroring Datadog APM / Honeycomb.
     */
    renderWaterfallTimeline(spans: readonly OtlpSpan[]): string;
    /**
     * Compiles an intuitive proportional ASCII Flame Graph showing percentage time distribution.
     */
    renderFlameGraph(spans: readonly OtlpSpan[]): {
        asciiFlameGraph: string;
        segments: readonly OtlpFlameGraphSegment[];
    };
    /**
     * Automatically diagnoses the slowest span and produces remediation recommendations.
     */
    diagnoseBottlenecks(spans: readonly OtlpSpan[]): OtlpBottleneckReport;
    /**
     * Serializes spans into standard OpenTelemetry (OTLP) JSON format.
     */
    serializeOtlpJson(spans: readonly OtlpSpan[], serviceName?: string): string;
}
