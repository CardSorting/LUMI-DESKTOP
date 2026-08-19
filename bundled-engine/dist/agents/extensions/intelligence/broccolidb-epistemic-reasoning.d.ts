/**
 * [LAYER: AGENTS EXTENSION]
 * Pass 124: Zero-Dependency Broccoli Epistemic Reasoning Engine
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/agent-context/ReasoningService.ts).
 * Implements Epistemic PageRank (EP-Rank) over knowledge graph nodes with damping factor score propagation,
 * contradiction edge decay, and logical contradiction detection. Zero external npm dependencies.
 */
import type { KnowledgeNode, KnowledgeEdge } from "./knowledge-graph-substrate.js";
export interface ContradictionReport {
    nodeId: string;
    conflictingNodeId: string;
    confidence: number;
    evidencePath: string[];
}
export declare class BroccoliEpistemicReasoningEngine {
    /**
     * Detects contradiction edge relations between knowledge graph nodes.
     */
    detectContradictions(nodes: KnowledgeNode[], edges: KnowledgeEdge[]): ContradictionReport[];
    /**
     * Epistemic PageRank (EP-Rank): Calculates graph-propagated knowledge confidence scores.
     * Iteratively updates node confidence based on supporting edge weights, hub centrality,
     * and contradiction decays.
     */
    calculateEpistemicPageRank(nodes: KnowledgeNode[], edges: KnowledgeEdge[], iterations?: number, dampingFactor?: number): Record<string, number>;
}
