/**
 * broccoli-reasoning-substrate.ts
 *
 * In-memory Broccolidb repository for streaming reasoning blocks, thinking summaries,
 * custom tag pairs, dynamic timeout floors, budget mappings, and token metrics (Phase 102 / ADR-056).
 */
import { DEFAULT_REASONING_TAG_PAIRS, DEFAULT_BUDGET_MAPPING } from "../../../tooling/extensions/reasoning/deterministic-reasoning-scrubber.js";
export class BroccoliReasoningSubstrate {
    blocks;
    effortLevel;
    customTimeoutFloors;
    customBudgetMapping;
    registeredTagPairs;
    defaultTimeoutFloorSeconds;
    totalReasoningTokens;
    totalVisibleTokens;
    constructor() {
        this.blocks = [];
        this.effortLevel = "medium";
        this.customTimeoutFloors = new Map();
        this.customBudgetMapping = new Map();
        for (const [level, tokens] of Object.entries(DEFAULT_BUDGET_MAPPING)) {
            this.customBudgetMapping.set(level, tokens);
        }
        this.registeredTagPairs = [...DEFAULT_REASONING_TAG_PAIRS];
        this.defaultTimeoutFloorSeconds = 90;
        this.totalReasoningTokens = 0;
        this.totalVisibleTokens = 0;
    }
    addBlock(block) {
        this.blocks.push(block);
        this.totalReasoningTokens += block.estimatedTokens;
    }
    getBlocks() {
        return this.blocks;
    }
    clearBlocks() {
        this.blocks = [];
    }
    setEffortLevel(level) {
        this.effortLevel = level;
    }
    getEffortLevel() {
        return this.effortLevel;
    }
    setTimeoutFloor(modelSlug, floorSeconds) {
        this.customTimeoutFloors.set(modelSlug.toLowerCase(), floorSeconds);
    }
    removeTimeoutFloor(modelSlug) {
        return this.customTimeoutFloors.delete(modelSlug.toLowerCase());
    }
    getTimeoutFloor(modelSlug) {
        return this.customTimeoutFloors.get(modelSlug.toLowerCase());
    }
    getTimeoutFloors() {
        const out = {};
        for (const [key, value] of this.customTimeoutFloors.entries()) {
            out[key] = value;
        }
        return out;
    }
    setDefaultTimeoutFloor(seconds) {
        this.defaultTimeoutFloorSeconds = seconds;
    }
    getDefaultTimeoutFloor() {
        return this.defaultTimeoutFloorSeconds;
    }
    setEffortBudget(effort, tokenLimit) {
        this.customBudgetMapping.set(effort, tokenLimit);
    }
    getBudgetMapping() {
        const out = {};
        for (const [level, tokens] of this.customBudgetMapping.entries()) {
            out[level] = tokens;
        }
        return out;
    }
    setTagPairs(pairs) {
        this.registeredTagPairs = [...pairs];
    }
    getTagPairs() {
        return [...this.registeredTagPairs];
    }
    recordTokens(reasoningTokens, visibleTokens) {
        this.totalReasoningTokens += reasoningTokens;
        this.totalVisibleTokens += visibleTokens;
    }
    getMetrics() {
        return {
            totalReasoningTokens: this.totalReasoningTokens,
            totalVisibleTokens: this.totalVisibleTokens,
        };
    }
    toSnapshot() {
        return {
            activeBlocks: [],
            completedBlocks: [...this.blocks],
            currentEffortLevel: this.effortLevel,
            totalReasoningTokensConsumed: this.totalReasoningTokens,
            totalVisibleTokensEmitted: this.totalVisibleTokens,
            customTimeoutFloors: this.getTimeoutFloors(),
            customBudgetMapping: this.getBudgetMapping(),
            registeredTagPairs: this.getTagPairs(),
            defaultTimeoutFloorSeconds: this.defaultTimeoutFloorSeconds,
        };
    }
    restoreSnapshot(snapshot) {
        this.blocks = [...snapshot.completedBlocks];
        this.effortLevel = snapshot.currentEffortLevel;
        this.totalReasoningTokens = snapshot.totalReasoningTokensConsumed;
        this.totalVisibleTokens = snapshot.totalVisibleTokensEmitted;
        this.defaultTimeoutFloorSeconds = snapshot.defaultTimeoutFloorSeconds ?? 90;
        this.customTimeoutFloors.clear();
        if (snapshot.customTimeoutFloors) {
            for (const [key, val] of Object.entries(snapshot.customTimeoutFloors)) {
                this.customTimeoutFloors.set(key, val);
            }
        }
        this.customBudgetMapping.clear();
        if (snapshot.customBudgetMapping) {
            for (const [key, val] of Object.entries(snapshot.customBudgetMapping)) {
                this.customBudgetMapping.set(key, val);
            }
        }
        if (snapshot.registeredTagPairs) {
            this.registeredTagPairs = [...snapshot.registeredTagPairs];
        }
    }
}
