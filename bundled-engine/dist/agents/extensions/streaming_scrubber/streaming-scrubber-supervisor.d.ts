/**
 * streaming-scrubber-supervisor.ts
 *
 * Master supervisor coordinating multi-session streaming delta filtration,
 * per-turn resets, stream completion flushes, health matrix audits, and metrics aggregation (Phase 137 / ADR-113 / Target #77).
 */
import type { BroccoliStreamingScrubberSubstrate } from "../../../sessions/extensions/streaming_scrubber/broccoli-streaming-scrubber-substrate.js";
import type { DeterministicStreamingScrubberEngine } from "./deterministic-streaming-scrubber-engine.js";
import type { StreamingScrubberDslQueryFilter, StreamingScrubberGroupBy, StreamingScrubberHealthAuditReport, StreamingScrubberMetricsReport, StreamingScrubberSortBy, StreamingScrubberSortDirection, StreamingScrubberState, StreamingScrubResult, StreamingThinkScrubberConfig, StreamingThinkScrubberMetrics } from "../../../core/contracts/streaming-think-scrubber.contracts.js";
export declare class StreamingScrubberSupervisor {
    private readonly substrate;
    private readonly engine;
    constructor(substrate: BroccoliStreamingScrubberSubstrate, engine: DeterministicStreamingScrubberEngine);
    getSubstrate(): BroccoliStreamingScrubberSubstrate;
    getEngine(): DeterministicStreamingScrubberEngine;
    configure(config: Partial<StreamingThinkScrubberConfig>): void;
    getConfig(): StreamingThinkScrubberConfig;
    getMetrics(): StreamingThinkScrubberMetrics;
    getMetricsReport(): StreamingScrubberMetricsReport;
    auditHealth(): StreamingScrubberHealthAuditReport;
    resetSession(sessionId: string): void;
    getSessionState(sessionId: string): StreamingScrubberState;
    /**
     * Feeds a delta chunk for a session and returns visible sanitized text.
     */
    feedDelta(sessionId: string, delta: string): string;
    /**
     * Feeds delta and records rich telemetric clean event.
     */
    feedDeltaWithMetrics(sessionId: string, delta: string): StreamingScrubResult;
    /**
     * Flushes held-back buffer at stream completion.
     */
    flushStream(sessionId: string): string;
    /**
     * Simulates full stream feeding and flushing for a sequence of delta chunks.
     */
    simulateStream(deltas: readonly string[], configOverride?: Partial<StreamingThinkScrubberConfig>): {
        emissions: string[];
        accumulatedText: string;
        totalSuppressedDeltas: number;
    };
    getGroupedEvents(groupBy?: StreamingScrubberGroupBy, sortBy?: StreamingScrubberSortBy, direction?: StreamingScrubberSortDirection): readonly import("../../../core/contracts/streaming-think-scrubber.contracts.js").StreamingScrubberGroupedLane[];
    queryDsl(query: StreamingScrubberDslQueryFilter | string): readonly import("../../../core/contracts/streaming-think-scrubber.contracts.js").StreamingScrubberEventRow[];
    bulkPurge(ids: readonly string[]): import("../../../core/contracts/streaming-think-scrubber.contracts.js").StreamingScrubberBulkMutationResult;
    bulkReset(sessionIds: readonly string[]): import("../../../core/contracts/streaming-think-scrubber.contracts.js").StreamingScrubberBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
}
