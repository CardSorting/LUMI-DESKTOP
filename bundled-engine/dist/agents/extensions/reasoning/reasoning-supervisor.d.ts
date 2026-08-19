/**
 * reasoning-supervisor.ts
 *
 * Master reasoning supervisor coordinating real-time stream scrubbing, reasoning effort tuning,
 * dynamic timeout floors, customizable tag parsing, and thinking budget governance (Phase 102 / ADR-056).
 */
import type { ReasoningBlock, ReasoningEffortLevel, ReasoningTagPair, ReasoningTimeoutConfig, ScrubbedStreamChunk } from "../../../core/contracts/reasoning.contracts.js";
import { DeterministicReasoningScrubber } from "../../../tooling/extensions/reasoning/deterministic-reasoning-scrubber.js";
import { BroccoliReasoningSubstrate } from "../../../sessions/extensions/reasoning/broccoli-reasoning-substrate.js";
export declare class ReasoningSupervisor {
    private scrubber;
    private substrate;
    constructor(scrubber: DeterministicReasoningScrubber, substrate: BroccoliReasoningSubstrate);
    /**
     * Processes a live streaming delta through the chunk-boundary scrubber.
     */
    scrubStreamDelta(delta: string): ScrubbedStreamChunk;
    /**
     * Flushes stream tail at end-of-stream.
     */
    flushStream(): ScrubbedStreamChunk;
    /**
     * Resets the streaming scrubber for a new turn.
     */
    resetStream(): void;
    /**
     * Scrubs a complete static message text.
     */
    scrubCompleteText(fullText: string): {
        visibleText: string;
        reasoningBlocks: readonly ReasoningBlock[];
    };
    registerTagPair(pair: ReasoningTagPair): void;
    removeTagPair(openTag: string): boolean;
    setTagPairs(pairs: readonly ReasoningTagPair[]): void;
    getTagPairs(): readonly ReasoningTagPair[];
    registerTimeoutConfig(config: ReasoningTimeoutConfig): void;
    setTimeoutFloor(modelSlug: string, floorSeconds: number): void;
    removeTimeoutFloor(modelSlug: string): boolean;
    setDefaultTimeoutFloor(seconds: number): void;
    getDefaultTimeoutFloor(): number;
    getTimeoutFloor(modelSlug: string): number;
    getAllTimeoutFloors(): Record<string, number>;
    setEffortLevel(level: ReasoningEffortLevel): void;
    getEffortLevel(): ReasoningEffortLevel;
    setEffortBudget(effort: ReasoningEffortLevel, tokenLimit: number): void;
    setBudgetMapping(mapping: Partial<Record<ReasoningEffortLevel, number>>): void;
    getBudgetMapping(): Record<ReasoningEffortLevel, number>;
    getThinkingBudgetTokens(): number;
    getRecordedReasoningBlocks(): readonly ReasoningBlock[];
    getReasoningMetrics(): {
        totalReasoningTokens: number;
        totalVisibleTokens: number;
    };
    clearReasoningState(): void;
}
