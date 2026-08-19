/**
 * otlp-supervisor.ts
 *
 * Supervisor orchestrator for OpenTelemetry (OTLP) Distributed Tracing (Phase 98 / ADR-128).
 * Governs W3C traceparent propagation, span lifecycle, visual flame graph compilation,
 * bottleneck diagnostics, telemetry exporter dispatch, and health matrix metrics.
 */
import type { OtlpBottleneckReport, OtlpExporterConfig, OtlpFlameGraphSegment, OtlpHealthMatrix, OtlpSpan, SpanKind, SpanStatusCode, W3CTraceContext } from "../../../core/contracts/otlp.contracts.js";
import { BroccoliOtlpSubstrate } from "../../../sessions/extensions/otlp/broccoli-otlp-substrate.js";
import { DeterministicOtlpEngine } from "../../../tooling/extensions/otlp/deterministic-otlp-engine.js";
export declare class OtlpSupervisor {
    private readonly substrate;
    private readonly engine;
    constructor(substrate: BroccoliOtlpSubstrate, engine: DeterministicOtlpEngine);
    isSkillEnabled(): boolean;
    getConfig(): OtlpExporterConfig;
    updateConfig(updates: Partial<OtlpExporterConfig>): OtlpExporterConfig;
    /**
     * Starts a new root or child span with W3C TraceContext.
     */
    startSpan(name: string, kind?: SpanKind, parentTraceparent?: string, attributes?: Record<string, string | number | boolean>): {
        span: OtlpSpan;
        traceContext: W3CTraceContext;
    };
    /**
     * Ends an active span with duration and status code.
     */
    endSpan(spanId: string, statusCode?: SpanStatusCode, statusDescription?: string, additionalAttributes?: Record<string, string | number | boolean>): OtlpSpan | undefined;
    addSpanEvent(spanId: string, name: string, attributes?: Record<string, string | number | boolean>): boolean;
    /**
     * Renders visual ASCII trace waterfall timeline.
     */
    renderWaterfallTimeline(traceId?: string): string;
    /**
     * Renders visual ASCII flame graph.
     */
    renderFlameGraph(traceId?: string): {
        asciiFlameGraph: string;
        segments: readonly OtlpFlameGraphSegment[];
    };
    /**
     * Automatically diagnoses bottlenecks in completed spans.
     */
    diagnoseBottlenecks(traceId?: string): OtlpBottleneckReport;
    getTraceSpans(traceId: string): readonly OtlpSpan[];
    /**
     * Filters spans by tag, category, error state, or minimum latency.
     */
    filterSpans(options?: {
        tagKey?: string;
        tagValue?: string;
        onlyErrors?: boolean;
        minDurationMs?: number;
        traceId?: string;
    }): readonly OtlpSpan[];
    listActiveSpans(): readonly OtlpSpan[];
    exportTracePayload(serviceName?: string, traceId?: string): string;
    flushSpanBuffer(): {
        success: boolean;
        flushedSpansCount: number;
        message: string;
    };
    inspectHealth(): OtlpHealthMatrix;
}
