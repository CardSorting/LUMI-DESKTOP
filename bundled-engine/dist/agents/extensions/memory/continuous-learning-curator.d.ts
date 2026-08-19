/**
 * continuous-learning-curator.ts
 *
 * Master Continuous Learning Curator.
 * Orchestrates mathematical exponential memory decay, stale fact pruning,
 * semantic node consolidation, and progressive prompt context envelopes.
 */
import type { CuratorOptions, KnowledgeNode } from "../../../core/contracts/memory-curator.contracts.js";
import { BroccoliLearningSubstrate } from "../../../sessions/extensions/memory/broccoli-learning-substrate.js";
export declare class ContinuousLearningCurator {
    private readonly substrate;
    private readonly options;
    constructor(substrate: BroccoliLearningSubstrate, options?: CuratorOptions);
    /**
     * Applies mathematical exponential decay to all active knowledge nodes.
     */
    applyDecay(now?: number): number;
    /**
     * Prunes low-confidence / decayed facts.
     */
    pruneStaleFacts(): string[];
    /**
     * Identifies candidate nodes for consolidation based on semantic overlap.
     */
    findConsolidationCandidates(minJaccard?: number): Array<[KnowledgeNode, KnowledgeNode]>;
    /**
     * Merges two knowledge nodes into a unified consolidated node.
     */
    consolidateNodes(nodeAId: string, nodeBId: string): KnowledgeNode | undefined;
    /**
     * Assembles a structured memory context envelope (LUMI-MEMORY/1) for LLM prompts.
     */
    buildMemoryPromptContext(maxTokens?: number): string;
    private tokenize;
    private calculateJaccard;
}
