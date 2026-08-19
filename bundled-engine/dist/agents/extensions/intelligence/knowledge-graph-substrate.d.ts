/**
 * [LAYER: AGENTS EXTENSION]
 * Pass 110: Cognitive Knowledge Graph Substrate
 *
 * Provides typed knowledge nodes, directional edges, BFS graph traversal,
 * tag-based searching, and hub-score importance ranking for workspace understanding.
 */
import { BroccoliEpistemicReasoningEngine, type ContradictionReport } from "./broccolidb-epistemic-reasoning.js";
export interface KnowledgeNode {
    id: string;
    type: string;
    content: string;
    tags: string[];
    confidence: number;
    hubScore: number;
    metadata?: Record<string, unknown>;
    createdAt: number;
}
export interface KnowledgeEdge {
    sourceId: string;
    targetId: string;
    type: string;
    weight: number;
    createdAt: number;
}
export interface GraphTraversalFilter {
    edgeTypes?: string[];
    minWeight?: number;
    direction?: "outbound" | "inbound" | "both";
    maxDepth?: number;
}
export declare class KnowledgeGraphSubstrate {
    private readonly nodes;
    private readonly edges;
    readonly reasoningEngine: BroccoliEpistemicReasoningEngine;
    /**
     * Computes Epistemic PageRank scores across graph nodes.
     */
    computeEpistemicPageRank(iterations?: number, dampingFactor?: number): Record<string, number>;
    /**
     * Detects logical contradiction relations in the graph.
     */
    detectContradictions(): ContradictionReport[];
    /**
     * Adds a knowledge node to the graph.
     */
    addNode(type: string, content: string, tags?: string[], confidence?: number, metadata?: Record<string, unknown>): KnowledgeNode;
    /**
     * Adds a directional weighted edge between two nodes.
     */
    addEdge(sourceId: string, targetId: string, type?: string, weight?: number): KnowledgeEdge | null;
    /**
     * Recalculates node hub-scores based on degree centrality.
     */
    private recalculateHubScores;
    /**
     * Retrieves nodes matching any of the specified tags.
     */
    searchByTags(tags: string[]): KnowledgeNode[];
    /**
     * Performs a breadth-first search (BFS) traversal starting from a given node.
     */
    traverse(startNodeId: string, filter?: GraphTraversalFilter): KnowledgeNode[];
    /**
     * Returns top hub nodes ordered by hub score.
     */
    getTopHubNodes(limit?: number): KnowledgeNode[];
    /**
     * Returns graph summary metrics.
     */
    getMetrics(): {
        nodeCount: number;
        edgeCount: number;
    };
    /**
     * Clears the graph state.
     */
    clear(): void;
}
