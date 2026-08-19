/**
 * reasoning-supervisor.ts
 *
 * Master reasoning supervisor coordinating real-time stream scrubbing, reasoning effort tuning,
 * dynamic timeout floors, customizable tag parsing, and thinking budget governance (Phase 102 / ADR-056).
 */
import { DeterministicReasoningScrubber } from "../../../tooling/extensions/reasoning/deterministic-reasoning-scrubber.js";
import { BroccoliReasoningSubstrate } from "../../../sessions/extensions/reasoning/broccoli-reasoning-substrate.js";
export class ReasoningSupervisor {
    scrubber;
    substrate;
    constructor(scrubber, substrate) {
        this.scrubber = scrubber;
        this.substrate = substrate;
    }
    /**
     * Processes a live streaming delta through the chunk-boundary scrubber.
     */
    scrubStreamDelta(delta) {
        const chunk = this.scrubber.feed(delta);
        if (chunk.completedBlocks.length > 0) {
            for (let i = 0; i < chunk.completedBlocks.length; i++) {
                this.substrate.addBlock(chunk.completedBlocks[i]);
            }
        }
        const visibleTokens = Math.ceil(chunk.visibleDelta.length / 4);
        const reasoningTokens = Math.ceil(chunk.reasoningDelta.length / 4);
        this.substrate.recordTokens(reasoningTokens, visibleTokens);
        return chunk;
    }
    /**
     * Flushes stream tail at end-of-stream.
     */
    flushStream() {
        const chunk = this.scrubber.flush();
        if (chunk.completedBlocks.length > 0) {
            for (let i = 0; i < chunk.completedBlocks.length; i++) {
                this.substrate.addBlock(chunk.completedBlocks[i]);
            }
        }
        const visibleTokens = Math.ceil(chunk.visibleDelta.length / 4);
        const reasoningTokens = Math.ceil(chunk.reasoningDelta.length / 4);
        this.substrate.recordTokens(reasoningTokens, visibleTokens);
        return chunk;
    }
    /**
     * Resets the streaming scrubber for a new turn.
     */
    resetStream() {
        this.scrubber.reset();
    }
    /**
     * Scrubs a complete static message text.
     */
    scrubCompleteText(fullText) {
        const res = this.scrubber.scrubCompleteText(fullText);
        for (let i = 0; i < res.reasoningBlocks.length; i++) {
            this.substrate.addBlock(res.reasoningBlocks[i]);
        }
        return res;
    }
    // ---------------------------------------------------------------------------
    // Dynamic Tag Configuration
    // ---------------------------------------------------------------------------
    registerTagPair(pair) {
        this.scrubber.registerTagPair(pair);
        this.substrate.setTagPairs(this.scrubber.getTagPairs());
    }
    removeTagPair(openTag) {
        const removed = this.scrubber.removeTagPair(openTag);
        if (removed) {
            this.substrate.setTagPairs(this.scrubber.getTagPairs());
        }
        return removed;
    }
    setTagPairs(pairs) {
        this.scrubber.setTagPairs(pairs);
        this.substrate.setTagPairs(pairs);
    }
    getTagPairs() {
        return this.scrubber.getTagPairs();
    }
    // ---------------------------------------------------------------------------
    // Dynamic Timeout Floors
    // ---------------------------------------------------------------------------
    registerTimeoutConfig(config) {
        this.scrubber.registerTimeoutConfig(config);
    }
    setTimeoutFloor(modelSlug, floorSeconds) {
        this.scrubber.setTimeoutFloor(modelSlug, floorSeconds);
        this.substrate.setTimeoutFloor(modelSlug, floorSeconds);
    }
    removeTimeoutFloor(modelSlug) {
        const removed = this.scrubber.removeTimeoutFloor(modelSlug);
        if (removed) {
            this.substrate.removeTimeoutFloor(modelSlug);
        }
        return removed;
    }
    setDefaultTimeoutFloor(seconds) {
        this.scrubber.setDefaultTimeoutFloor(seconds);
        this.substrate.setDefaultTimeoutFloor(seconds);
    }
    getDefaultTimeoutFloor() {
        return this.scrubber.getDefaultTimeoutFloor();
    }
    getTimeoutFloor(modelSlug) {
        const customFloors = this.substrate.getTimeoutFloors();
        return this.scrubber.getReasoningTimeoutFloor(modelSlug, customFloors);
    }
    getAllTimeoutFloors() {
        return this.scrubber.getAllTimeoutFloors();
    }
    // ---------------------------------------------------------------------------
    // Dynamic Effort Levels & Thinking Budgets
    // ---------------------------------------------------------------------------
    setEffortLevel(level) {
        this.substrate.setEffortLevel(level);
    }
    getEffortLevel() {
        return this.substrate.getEffortLevel();
    }
    setEffortBudget(effort, tokenLimit) {
        this.scrubber.setEffortBudget(effort, tokenLimit);
        this.substrate.setEffortBudget(effort, tokenLimit);
    }
    setBudgetMapping(mapping) {
        this.scrubber.setBudgetMapping(mapping);
        for (const [level, tokens] of Object.entries(mapping)) {
            if (tokens !== undefined) {
                this.substrate.setEffortBudget(level, tokens);
            }
        }
    }
    getBudgetMapping() {
        return this.scrubber.getBudgetMapping();
    }
    getThinkingBudgetTokens() {
        return this.scrubber.getReasoningEffortTokenLimit(this.substrate.getEffortLevel());
    }
    // ---------------------------------------------------------------------------
    // Metrics & Inspection
    // ---------------------------------------------------------------------------
    getRecordedReasoningBlocks() {
        return this.substrate.getBlocks();
    }
    getReasoningMetrics() {
        return this.substrate.getMetrics();
    }
    clearReasoningState() {
        this.scrubber.reset();
        this.substrate.clearBlocks();
    }
}
