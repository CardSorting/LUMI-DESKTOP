/**
 * broccoli-otlp-substrate.ts
 *
 * In-memory Zero-GC Broccolidb substrate for OpenTelemetry (OTLP) Distributed Tracing (Phase 98 / ADR-128).
 * Manages active in-flight spans, completed span ring buffers (1,000 capacity), trace associations,
 * and O(1) state snapshotting under the AKD-DSO Monolith architecture.
 */
import type { OtlpExporterConfig, OtlpSpan, OtlpSubstrateSnapshot } from "../../../core/contracts/otlp.contracts.js";
export declare class BroccoliOtlpSubstrate {
    private config;
    private readonly activeSpans;
    private readonly completedSpansRing;
    private readonly maxRingCapacity;
    private totalSpansRecorded;
    private totalTracesCompleted;
    getConfig(): OtlpExporterConfig;
    updateConfig(updates: Partial<OtlpExporterConfig>): OtlpExporterConfig;
    startSpan(span: OtlpSpan): void;
    getActiveSpan(spanId: string): OtlpSpan | undefined;
    listActiveSpans(): readonly OtlpSpan[];
    endSpan(spanId: string, updates?: Partial<OtlpSpan>): OtlpSpan | undefined;
    listCompletedSpans(traceId?: string): readonly OtlpSpan[];
    getSpan(spanId: string): OtlpSpan | undefined;
    upsertActiveSpan(span: OtlpSpan): void;
    clearBuffer(): void;
    clearSpans(): void;
    listSpans(): readonly OtlpSpan[];
    exportSnapshot(): OtlpSubstrateSnapshot;
    importSnapshot(snapshot: OtlpSubstrateSnapshot): void;
}
