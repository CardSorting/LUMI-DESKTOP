/**
 * broccoli-otlp-substrate.ts
 *
 * In-memory Zero-GC Broccolidb substrate for OpenTelemetry (OTLP) Distributed Tracing (Phase 98 / ADR-128).
 * Manages active in-flight spans, completed span ring buffers (1,000 capacity), trace associations,
 * and O(1) state snapshotting under the AKD-DSO Monolith architecture.
 */
const DEFAULT_OTLP_CONFIG = {
    enabled: false, // Fail-closed default
    endpointUrl: "http://localhost:4318/v1/traces",
    headers: {},
    samplingRate: 1.0,
    batchSize: 50,
    maxQueueSize: 1000,
    exportTimeoutMs: 5000,
    compression: "none",
};
export class BroccoliOtlpSubstrate {
    config = { ...DEFAULT_OTLP_CONFIG };
    activeSpans = new Map();
    completedSpansRing = [];
    maxRingCapacity = 1000;
    totalSpansRecorded = 0;
    totalTracesCompleted = 0;
    getConfig() {
        return { ...this.config, headers: { ...this.config.headers } };
    }
    updateConfig(updates) {
        this.config = {
            ...this.config,
            ...updates,
            headers: updates.headers ? { ...updates.headers } : this.config.headers,
        };
        return this.getConfig();
    }
    startSpan(span) {
        this.activeSpans.set(span.spanId, span);
        this.totalSpansRecorded++;
    }
    getActiveSpan(spanId) {
        return this.activeSpans.get(spanId);
    }
    listActiveSpans() {
        return Array.from(this.activeSpans.values());
    }
    endSpan(spanId, updates = {}) {
        const existing = this.activeSpans.get(spanId);
        if (!existing)
            return undefined;
        const endTime = updates.endTimeUnixNano || Date.now() * 1_000_000;
        const durationMs = updates.durationMs || Math.max(0, (endTime - existing.startTimeUnixNano) / 1_000_000);
        const completed = {
            ...existing,
            ...updates,
            endTimeUnixNano: endTime,
            durationMs,
            status: updates.status || { code: "OK" },
        };
        this.activeSpans.delete(spanId);
        if (this.completedSpansRing.length >= this.maxRingCapacity) {
            this.completedSpansRing.shift();
        }
        this.completedSpansRing.push(completed);
        if (!completed.parentSpanId) {
            this.totalTracesCompleted++;
        }
        return completed;
    }
    listCompletedSpans(traceId) {
        if (traceId) {
            return this.completedSpansRing.filter((s) => s.traceId === traceId);
        }
        return [...this.completedSpansRing];
    }
    getSpan(spanId) {
        return this.activeSpans.get(spanId) || this.completedSpansRing.find((s) => s.spanId === spanId);
    }
    upsertActiveSpan(span) {
        this.activeSpans.set(span.spanId, span);
    }
    clearBuffer() {
        this.activeSpans.clear();
        this.completedSpansRing.length = 0;
    }
    clearSpans() {
        this.clearBuffer();
    }
    listSpans() {
        return [...Array.from(this.activeSpans.values()), ...this.completedSpansRing];
    }
    exportSnapshot() {
        return {
            activeSpans: Array.from(this.activeSpans.values()),
            completedSpans: [...this.completedSpansRing],
            config: this.getConfig(),
            totalSpansRecorded: this.totalSpansRecorded,
            totalTracesCompleted: this.totalTracesCompleted,
        };
    }
    importSnapshot(snapshot) {
        this.activeSpans.clear();
        for (const span of snapshot.activeSpans) {
            this.activeSpans.set(span.spanId, span);
        }
        this.completedSpansRing.length = 0;
        this.completedSpansRing.push(...snapshot.completedSpans);
        this.config = { ...snapshot.config };
        this.totalSpansRecorded = snapshot.totalSpansRecorded;
        this.totalTracesCompleted = snapshot.totalTracesCompleted;
    }
}
