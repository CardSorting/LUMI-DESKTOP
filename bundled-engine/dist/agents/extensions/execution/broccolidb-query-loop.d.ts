/**
 * [LAYER: AGENTS EXTENSION]
 * Pass 157: Zero-Dependency Broccoli Query Loop Orchestrator
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/agent-context/QueryLoop.ts).
 * Orchestrates the autonomous execution of an agentic turn, tracking turn counts, tool execution rounds,
 * token consumption, and context window compaction barrier checks. Zero external npm dependencies.
 */
export interface QueryLoopState {
    turnCount: number;
    toolRounds: number;
    tokensUsed: number;
    status: "active" | "completed" | "failed" | "compacting";
    lastCompactedTurn?: number;
}
export declare class BroccoliQueryLoopOrchestrator {
    private state;
    private readonly contextWindowLimit;
    private readonly compactThresholdPercent;
    constructor(contextWindowLimit?: number, compactThresholdPercent?: number);
    /**
     * Advances the loop state by one turn tick.
     */
    advanceTurn(tokenDelta?: number): QueryLoopState;
    /**
     * Records a completed tool execution round.
     */
    recordToolRound(roundCount?: number): void;
    /**
     * Resets token usage post-compaction barrier resolution.
     */
    resetAfterCompaction(compactedTokenCount: number): void;
    /**
     * Returns current query loop state metrics.
     */
    getState(): QueryLoopState;
}
