/**
 * [LAYER: AGENTS EXTENSION]
 * Pass 110: Cognitive Knowledge Graph Substrate
 *
 * Provides typed knowledge nodes, directional edges, BFS graph traversal,
 * tag-based searching, and hub-score importance ranking for workspace understanding.
 */
import { randomUUID } from "node:crypto";
import { BroccoliEpistemicReasoningEngine } from "./broccolidb-epistemic-reasoning.js";
export class KnowledgeGraphSubstrate {
    nodes = new Map();
    edges = [];
    reasoningEngine = new BroccoliEpistemicReasoningEngine();
    /**
     * Computes Epistemic PageRank scores across graph nodes.
     */
    computeEpistemicPageRank(iterations = 10, dampingFactor = 0.85) {
        const allNodes = Array.from(this.nodes.values());
        const ranks = this.reasoningEngine.calculateEpistemicPageRank(allNodes, this.edges, iterations, dampingFactor);
        for (const node of allNodes) {
            if (ranks[node.id] !== undefined) {
                node.confidence = Math.round(ranks[node.id] * 1000) / 1000;
            }
        }
        return ranks;
    }
    /**
     * Detects logical contradiction relations in the graph.
     */
    detectContradictions() {
        return this.reasoningEngine.detectContradictions(Array.from(this.nodes.values()), this.edges);
    }
    /**
     * Adds a knowledge node to the graph.
     */
    addNode(type, content, tags = [], confidence = 1.0, metadata) {
        const node = {
            id: randomUUID(),
            type,
            content,
            tags,
            confidence,
            hubScore: 0,
            metadata,
            createdAt: Date.now(),
        };
        this.nodes.set(node.id, node);
        this.recalculateHubScores();
        return node;
    }
    /**
     * Adds a directional weighted edge between two nodes.
     */
    addEdge(sourceId, targetId, type = "relates_to", weight = 1.0) {
        if (!this.nodes.has(sourceId) || !this.nodes.has(targetId)) {
            return null;
        }
        const edge = {
            sourceId,
            targetId,
            type,
            weight,
            createdAt: Date.now(),
        };
        this.edges.push(edge);
        this.recalculateHubScores();
        return edge;
    }
    /**
     * Recalculates node hub-scores based on degree centrality.
     */
    recalculateHubScores() {
        const degreeMap = new Map();
        for (const edge of this.edges) {
            degreeMap.set(edge.sourceId, (degreeMap.get(edge.sourceId) ?? 0) + edge.weight);
            degreeMap.set(edge.targetId, (degreeMap.get(edge.targetId) ?? 0) + edge.weight);
        }
        for (const [id, node] of this.nodes.entries()) {
            node.hubScore = degreeMap.get(id) ?? 0;
        }
    }
    /**
     * Retrieves nodes matching any of the specified tags.
     */
    searchByTags(tags) {
        const lowerTags = tags.map((t) => t.toLowerCase());
        const results = [];
        for (const node of this.nodes.values()) {
            if (node.tags.some((t) => lowerTags.includes(t.toLowerCase()))) {
                results.push(node);
            }
        }
        return results.sort((a, b) => b.hubScore - a.hubScore);
    }
    /**
     * Performs a breadth-first search (BFS) traversal starting from a given node.
     */
    traverse(startNodeId, filter = {}) {
        const startNode = this.nodes.get(startNodeId);
        if (!startNode)
            return [];
        const maxDepth = filter.maxDepth ?? 3;
        const direction = filter.direction ?? "both";
        const minWeight = filter.minWeight ?? 0;
        const visited = new Set([startNodeId]);
        const queue = [{ id: startNodeId, depth: 0 }];
        const result = [startNode];
        while (queue.length > 0) {
            const current = queue.shift();
            if (current.depth >= maxDepth)
                continue;
            for (const edge of this.edges) {
                if (edge.weight < minWeight)
                    continue;
                if (filter.edgeTypes && !filter.edgeTypes.includes(edge.type))
                    continue;
                let nextId = null;
                if ((direction === "outbound" || direction === "both") && edge.sourceId === current.id) {
                    nextId = edge.targetId;
                }
                else if ((direction === "inbound" || direction === "both") && edge.targetId === current.id) {
                    nextId = edge.sourceId;
                }
                if (nextId && !visited.has(nextId)) {
                    visited.add(nextId);
                    const nextNode = this.nodes.get(nextId);
                    if (nextNode) {
                        result.push(nextNode);
                        queue.push({ id: nextId, depth: current.depth + 1 });
                    }
                }
            }
        }
        return result;
    }
    /**
     * Returns top hub nodes ordered by hub score.
     */
    getTopHubNodes(limit = 10) {
        return Array.from(this.nodes.values())
            .sort((a, b) => b.hubScore - a.hubScore)
            .slice(0, limit);
    }
    /**
     * Returns graph summary metrics.
     */
    getMetrics() {
        return {
            nodeCount: this.nodes.size,
            edgeCount: this.edges.length,
        };
    }
    /**
     * Clears the graph state.
     */
    clear() {
        this.nodes.clear();
        this.edges.length = 0;
    }
}
