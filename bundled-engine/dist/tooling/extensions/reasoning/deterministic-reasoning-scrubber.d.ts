/**
 * deterministic-reasoning-scrubber.ts
 *
 * Deterministic streaming reasoning scrubber with dynamic chunk-boundary tag lookahead,
 * zero-GC state machines, dynamic user-driven timeout floors, and customizable thinking budgets (Phase 102 / ADR-056).
 */
import type { ReasoningBlock, ReasoningEffortLevel, ReasoningScrubberOptions, ReasoningTagPair, ReasoningTimeoutConfig, ScrubbedStreamChunk } from "../../../core/contracts/reasoning.contracts.js";
export declare const DEFAULT_REASONING_TAG_PAIRS: readonly ReasoningTagPair[];
export declare const KNOWN_REASONING_TIMEOUT_FLOORS: readonly ReasoningTimeoutConfig[];
export declare const DEFAULT_BUDGET_MAPPING: Record<ReasoningEffortLevel, number>;
export declare class DeterministicReasoningScrubber {
    private tagPairs;
    private maxOpenTagLength;
    private maxCloseTagLength;
    private customTimeoutFloors;
    private timeoutConfigs;
    private defaultTimeoutFloorSeconds;
    private budgetMapping;
    private inReasoningBlock;
    private activeOpenTag;
    private activeCloseTag;
    private pendingBuffer;
    private currentBlockContent;
    private currentBlockStartTime;
    private blockCounter;
    private completedBlocks;
    constructor(options?: ReasoningScrubberOptions);
    private recalculateTagLengths;
    registerTagPair(pair: ReasoningTagPair): void;
    removeTagPair(openTag: string): boolean;
    setTagPairs(pairs: readonly ReasoningTagPair[]): void;
    getTagPairs(): readonly ReasoningTagPair[];
    resetTagPairsToDefaults(): void;
    registerTimeoutConfig(config: ReasoningTimeoutConfig): void;
    setTimeoutFloor(modelSlug: string, floorSeconds: number): void;
    removeTimeoutFloor(modelSlug: string): boolean;
    setDefaultTimeoutFloor(seconds: number): void;
    getDefaultTimeoutFloor(): number;
    getAllTimeoutFloors(): Record<string, number>;
    getReasoningTimeoutFloor(modelSlug: string, perRequestFloors?: Record<string, number>): number;
    setEffortBudget(effort: ReasoningEffortLevel, tokenLimit: number): void;
    setBudgetMapping(mapping: Partial<Record<ReasoningEffortLevel, number>>): void;
    getBudgetMapping(): Record<ReasoningEffortLevel, number>;
    getReasoningEffortTokenLimit(effort: ReasoningEffortLevel): number;
    /**
     * Resets the streaming state machine for a new turn.
     */
    reset(): void;
    /**
     * Feeds an incoming streaming text delta through the chunk-boundary tag scrubber.
     */
    feed(delta: string): ScrubbedStreamChunk;
    /**
     * Flushes any remaining pending buffer at the end of the stream.
     */
    flush(): ScrubbedStreamChunk;
    /**
     * Helper to scrub a complete static text string in one pass.
     */
    scrubCompleteText(fullText: string): {
        visibleText: string;
        reasoningBlocks: readonly ReasoningBlock[];
    };
    getCompletedBlocks(): readonly ReasoningBlock[];
}
