/**
 * broccoli-reasoning-substrate.ts
 *
 * In-memory Broccolidb repository for streaming reasoning blocks, thinking summaries,
 * custom tag pairs, dynamic timeout floors, budget mappings, and token metrics (Phase 102 / ADR-056).
 */
import type { ReasoningBlock, ReasoningEffortLevel, ReasoningTagPair, ReasoningWorkspaceSnapshot } from "../../../core/contracts/reasoning.contracts.js";
export declare class BroccoliReasoningSubstrate {
    private blocks;
    private effortLevel;
    private customTimeoutFloors;
    private customBudgetMapping;
    private registeredTagPairs;
    private defaultTimeoutFloorSeconds;
    private totalReasoningTokens;
    private totalVisibleTokens;
    constructor();
    addBlock(block: ReasoningBlock): void;
    getBlocks(): readonly ReasoningBlock[];
    clearBlocks(): void;
    setEffortLevel(level: ReasoningEffortLevel): void;
    getEffortLevel(): ReasoningEffortLevel;
    setTimeoutFloor(modelSlug: string, floorSeconds: number): void;
    removeTimeoutFloor(modelSlug: string): boolean;
    getTimeoutFloor(modelSlug: string): number | undefined;
    getTimeoutFloors(): Record<string, number>;
    setDefaultTimeoutFloor(seconds: number): void;
    getDefaultTimeoutFloor(): number;
    setEffortBudget(effort: ReasoningEffortLevel, tokenLimit: number): void;
    getBudgetMapping(): Record<ReasoningEffortLevel, number>;
    setTagPairs(pairs: readonly ReasoningTagPair[]): void;
    getTagPairs(): readonly ReasoningTagPair[];
    recordTokens(reasoningTokens: number, visibleTokens: number): void;
    getMetrics(): {
        totalReasoningTokens: number;
        totalVisibleTokens: number;
    };
    toSnapshot(): ReasoningWorkspaceSnapshot;
    restoreSnapshot(snapshot: ReasoningWorkspaceSnapshot): void;
}
