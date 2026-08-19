/**
 * streaming-scrubber-supervisor.ts
 *
 * Master supervisor coordinating multi-session streaming delta filtration,
 * per-turn resets, stream completion flushes, health matrix audits, and metrics aggregation (Phase 137 / ADR-113 / Target #77).
 */
export class StreamingScrubberSupervisor {
    substrate;
    engine;
    constructor(substrate, engine) {
        this.substrate = substrate;
        this.engine = engine;
    }
    getSubstrate() {
        return this.substrate;
    }
    getEngine() {
        return this.engine;
    }
    configure(config) {
        this.substrate.setConfig(config);
    }
    getConfig() {
        return this.substrate.getConfig();
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    getMetricsReport() {
        return this.substrate.getMetricsReport();
    }
    auditHealth() {
        return this.substrate.auditHealth();
    }
    resetSession(sessionId) {
        this.substrate.resetSession(sessionId);
    }
    getSessionState(sessionId) {
        return this.substrate.getSessionState(sessionId);
    }
    /**
     * Feeds a delta chunk for a session and returns visible sanitized text.
     */
    feedDelta(sessionId, delta) {
        const config = this.substrate.getConfig();
        const state = this.substrate.getSessionState(sessionId);
        const result = this.engine.feed(delta, state, config);
        this.substrate.setSessionState(sessionId, result.nextState);
        this.substrate.recordDelta({
            suppressed: result.suppressed,
            blockEntered: result.blockEntered,
            heldBackTail: result.heldBackTail,
        });
        return result.visibleText;
    }
    /**
     * Feeds delta and records rich telemetric clean event.
     */
    feedDeltaWithMetrics(sessionId, delta) {
        const startedAt = performance.now();
        const config = this.substrate.getConfig();
        const state = this.substrate.getSessionState(sessionId);
        const result = this.engine.feed(delta, state, config);
        this.substrate.setSessionState(sessionId, result.nextState);
        this.substrate.recordDelta({
            suppressed: result.suppressed,
            blockEntered: result.blockEntered,
            heldBackTail: result.heldBackTail,
        });
        const durationMs = Number((performance.now() - startedAt).toFixed(4));
        const emittedSize = result.visibleText.length;
        const deltaSize = delta.length;
        const suppressedSize = deltaSize > emittedSize ? deltaSize - emittedSize : 0;
        const id = `scrub-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        this.substrate.recordEvent({
            id,
            sessionId,
            turnIndex: result.nextState.turnIndex,
            deltaSize,
            emittedSize,
            suppressedSize,
            inBlock: result.nextState.inBlock,
            durationMs,
            timestamp: Date.now(),
        });
        return {
            emittedText: result.visibleText,
            heldBackText: result.nextState.heldBuffer,
            suppressedText: suppressedSize > 0 ? "[SUPPRESSED_REASONING]" : "",
            inReasoningBlock: result.nextState.inBlock,
            deltaSize,
            emittedSize,
            durationMs,
        };
    }
    /**
     * Flushes held-back buffer at stream completion.
     */
    flushStream(sessionId) {
        const config = this.substrate.getConfig();
        const state = this.substrate.getSessionState(sessionId);
        const result = this.engine.flush(state, config);
        this.substrate.setSessionState(sessionId, result.nextState);
        this.substrate.recordFlush();
        return result.tailText;
    }
    /**
     * Simulates full stream feeding and flushing for a sequence of delta chunks.
     */
    simulateStream(deltas, configOverride) {
        const config = {
            ...this.substrate.getConfig(),
            ...configOverride,
        };
        let state = {
            inBlock: false,
            heldBuffer: "",
            lastEmittedEndedNewline: true,
            turnIndex: 0,
        };
        const emissions = [];
        let totalSuppressedDeltas = 0;
        for (const delta of deltas) {
            const res = this.engine.feed(delta, state, config);
            state = res.nextState;
            if (res.suppressed) {
                totalSuppressedDeltas++;
            }
            if (res.visibleText) {
                emissions.push(res.visibleText);
            }
        }
        const flushRes = this.engine.flush(state, config);
        if (flushRes.tailText) {
            emissions.push(flushRes.tailText);
        }
        return {
            emissions,
            accumulatedText: emissions.join(""),
            totalSuppressedDeltas,
        };
    }
    getGroupedEvents(groupBy, sortBy, direction) {
        return this.substrate.getGroupedEvents(groupBy, sortBy, direction);
    }
    queryDsl(query) {
        return this.substrate.queryEventsDsl(query);
    }
    bulkPurge(ids) {
        return this.substrate.bulkPurgeEvents(ids);
    }
    bulkReset(sessionIds) {
        return this.substrate.bulkResetSessions(sessionIds);
    }
    undo() {
        return this.substrate.undo();
    }
    redo() {
        return this.substrate.redo();
    }
    exportHtml() {
        return this.substrate.exportInteractiveHtmlView();
    }
    exportMarkdown() {
        return this.substrate.exportMarkdownReport();
    }
    exportCsv() {
        return this.substrate.exportCsvReport();
    }
}
