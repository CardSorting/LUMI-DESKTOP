/**
 * semantic-knowledge-graph.ts
 *
 * In-memory typed Directed Acyclic Graph (DAG) and knowledge adjacency network.
 * Features bidirectional adjacency indexing, topological shortest-path traversal (BFS),
 * and zero-GC BM25/Jaccard lexical-semantic search.
 */
import type { KnowledgeEdge, KnowledgeNode, KnowledgeGraphSnapshot, MemoryQueryOptions, MemoryRecallResult } from "../../../core/contracts/memory-curator.contracts.js";
export declare class SemanticKnowledgeGraph {
    private readonly nodes;
    private readonly outEdges;
    private readonly inEdges;
    addNode(node: KnowledgeNode): void;
    getNode(id: string): KnowledgeNode | undefined;
    removeNode(id: string): boolean;
    addEdge(edge: KnowledgeEdge): void;
    removeEdge(source: string, target: string, relation?: string): boolean;
    getNeighbors(id: string): KnowledgeNode[];
    getEdges(id: string): {
        outgoing: KnowledgeEdge[];
        incoming: KnowledgeEdge[];
    };
    /**
     * Topological shortest path (BFS) between two knowledge nodes.
     */
    findShortestPath(startId: string, targetId: string): string[] | undefined;
    /**
     * Semantic recall ranking combining Jaccard term overlap and graph connectivity.
     */
    search(options: MemoryQueryOptions): MemoryRecallResult[];
    exportSnapshot(): KnowledgeGraphSnapshot;
    importSnapshot(snapshot: KnowledgeGraphSnapshot): void;
    getAllNodes(): KnowledgeNode[];
    getAllEdges(): KnowledgeEdge[];
    clear(): void;
    private tokenize;
    private calculateJaccard;
}
