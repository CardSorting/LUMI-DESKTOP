/**
 * deterministic-streaming-scrubber-engine.ts
 *
 * Pure TypeScript stateful streaming scrubber handling chunked delta feeds,
 * partial-tag tail holdback across chunk boundaries, boundary-gated block openers,
 * closed pair extraction, and end-of-stream flushing (Phase 137 / ADR-113 / Target #70).
 */
import type { StreamingScrubberState, StreamingThinkScrubberConfig } from "../../../core/contracts/streaming-think-scrubber.contracts.js";
export declare class DeterministicStreamingScrubberEngine {
    private readonly openTags;
    private readonly closeTags;
    constructor(tagNames?: readonly string[]);
    /**
     * Feeds one delta chunk; returns scrubbed visible portion and updated state.
     */
    feed(text: string, state: StreamingScrubberState, config: StreamingThinkScrubberConfig): {
        visibleText: string;
        nextState: StreamingScrubberState;
        suppressed: boolean;
        blockEntered: boolean;
        heldBackTail: boolean;
    };
    /**
     * End-of-stream flush.
     */
    flush(state: StreamingScrubberState, config: StreamingThinkScrubberConfig): {
        tailText: string;
        nextState: StreamingScrubberState;
    };
    private findFirstTag;
    private maxPartialSuffix;
    private findEarliestClosedPair;
    private findOpenAtBoundary;
    private isAtBoundary;
    private stripOrphanCloseTags;
    formatScrubResult(result: {
        emittedLength: number;
        deltaLength: number;
        inBlock: boolean;
        durationMs: number;
    }): string;
    formatScrubberState(state: StreamingScrubberState): string;
}
