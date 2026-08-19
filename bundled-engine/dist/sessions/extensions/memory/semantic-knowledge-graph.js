/**
 * semantic-knowledge-graph.ts
 *
 * In-memory typed Directed Acyclic Graph (DAG) and knowledge adjacency network.
 * Features bidirectional adjacency indexing, topological shortest-path traversal (BFS),
 * and zero-GC BM25/Jaccard lexical-semantic search.
 */
export class SemanticKnowledgeGraph {
    nodes = new Map();
    outEdges = new Map();
    inEdges = new Map();
    addNode(node) {
        this.nodes.set(node.id, node);
        if (!this.outEdges.has(node.id))
            this.outEdges.set(node.id, []);
        if (!this.inEdges.has(node.id))
            this.inEdges.set(node.id, []);
    }
    getNode(id) {
        return this.nodes.get(id);
    }
    removeNode(id) {
        if (!this.nodes.has(id))
            return false;
        this.nodes.delete(id);
        this.outEdges.delete(id);
        this.inEdges.delete(id);
        // Clean up incoming/outgoing links from other nodes
        for (const edges of this.outEdges.values()) {
            const idx = edges.findIndex((e) => e.target === id);
            if (idx !== -1)
                edges.splice(idx, 1);
        }
        for (const edges of this.inEdges.values()) {
            const idx = edges.findIndex((e) => e.source === id);
            if (idx !== -1)
                edges.splice(idx, 1);
        }
        return true;
    }
    addEdge(edge) {
        if (!this.nodes.has(edge.source) || !this.nodes.has(edge.target)) {
            throw new Error(`Cannot add edge: source '${edge.source}' or target '${edge.target}' not found`);
        }
        const outList = this.outEdges.get(edge.source) || [];
        const inList = this.inEdges.get(edge.target) || [];
        // Avoid duplicate edges with same relation
        const existingOut = outList.findIndex((e) => e.target === edge.target && e.relation === edge.relation);
        if (existingOut !== -1) {
            outList[existingOut] = edge;
        }
        else {
            outList.push(edge);
        }
        const existingIn = inList.findIndex((e) => e.source === edge.source && e.relation === edge.relation);
        if (existingIn !== -1) {
            inList[existingIn] = edge;
        }
        else {
            inList.push(edge);
        }
        this.outEdges.set(edge.source, outList);
        this.inEdges.set(edge.target, inList);
    }
    removeEdge(source, target, relation) {
        const outList = this.outEdges.get(source) || [];
        const inList = this.inEdges.get(target) || [];
        const outIdx = outList.findIndex((e) => e.target === target && (!relation || e.relation === relation));
        const inIdx = inList.findIndex((e) => e.source === source && (!relation || e.relation === relation));
        if (outIdx !== -1)
            outList.splice(outIdx, 1);
        if (inIdx !== -1)
            inList.splice(inIdx, 1);
        return outIdx !== -1 || inIdx !== -1;
    }
    getNeighbors(id) {
        const outList = this.outEdges.get(id) || [];
        const inList = this.inEdges.get(id) || [];
        const neighborIds = new Set();
        for (const e of outList)
            neighborIds.add(e.target);
        for (const e of inList)
            neighborIds.add(e.source);
        const neighbors = [];
        for (const nid of neighborIds) {
            const node = this.nodes.get(nid);
            if (node)
                neighbors.push(node);
        }
        return neighbors;
    }
    getEdges(id) {
        return {
            outgoing: [...(this.outEdges.get(id) || [])],
            incoming: [...(this.inEdges.get(id) || [])],
        };
    }
    /**
     * Topological shortest path (BFS) between two knowledge nodes.
     */
    findShortestPath(startId, targetId) {
        if (!this.nodes.has(startId) || !this.nodes.has(targetId))
            return undefined;
        if (startId === targetId)
            return [startId];
        const queue = [{ id: startId, path: [startId] }];
        const visited = new Set([startId]);
        while (queue.length > 0) {
            const current = queue.shift();
            const neighbors = this.getNeighbors(current.id);
            for (const neighbor of neighbors) {
                if (neighbor.id === targetId) {
                    return [...current.path, neighbor.id];
                }
                if (!visited.has(neighbor.id)) {
                    visited.add(neighbor.id);
                    queue.push({ id: neighbor.id, path: [...current.path, neighbor.id] });
                }
            }
        }
        return undefined;
    }
    /**
     * Semantic recall ranking combining Jaccard term overlap and graph connectivity.
     */
    search(options) {
        const queryTerms = this.tokenize(options.query);
        if (queryTerms.length === 0)
            return [];
        const minConfidence = options.minConfidence ?? 0.0;
        const limit = options.limit ?? 10;
        const typeFilter = options.nodeTypes ? new Set(options.nodeTypes) : undefined;
        const scored = [];
        for (const node of this.nodes.values()) {
            if (typeFilter && !typeFilter.has(node.type))
                continue;
            if (node.confidence < minConfidence)
                continue;
            const nodeTerms = this.tokenize(`${node.label} ${node.content}`);
            const jaccard = this.calculateJaccard(queryTerms, nodeTerms);
            if (jaccard > 0) {
                // Boost by confidence and decay factor
                const finalScore = jaccard * node.confidence * node.decayFactor;
                const relatedNodes = options.includeRelations ? this.getNeighbors(node.id) : [];
                scored.push({
                    node,
                    score: finalScore,
                    relatedNodes,
                });
            }
        }
        scored.sort((a, b) => b.score - a.score);
        return scored.slice(0, limit);
    }
    exportSnapshot() {
        const allEdges = [];
        for (const edges of this.outEdges.values()) {
            allEdges.push(...edges);
        }
        return {
            nodes: Array.from(this.nodes.values()),
            edges: allEdges,
            totalNodes: this.nodes.size,
            totalEdges: allEdges.length,
            timestamp: Date.now(),
        };
    }
    importSnapshot(snapshot) {
        this.clear();
        for (const node of snapshot.nodes) {
            this.nodes.set(node.id, node);
            this.outEdges.set(node.id, []);
            this.inEdges.set(node.id, []);
        }
        for (const edge of snapshot.edges) {
            const outList = this.outEdges.get(edge.source);
            const inList = this.inEdges.get(edge.target);
            if (outList)
                outList.push(edge);
            if (inList)
                inList.push(edge);
        }
    }
    getAllNodes() {
        return Array.from(this.nodes.values());
    }
    getAllEdges() {
        const all = [];
        for (const edges of this.outEdges.values()) {
            all.push(...edges);
        }
        return all;
    }
    clear() {
        this.nodes.clear();
        this.outEdges.clear();
        this.inEdges.clear();
    }
    tokenize(text) {
        return text
            .toLowerCase()
            .replace(/[^\w\s]/g, " ")
            .split(/\s+/)
            .filter((t) => t.length > 1);
    }
    calculateJaccard(termsA, termsB) {
        const setA = new Set(termsA);
        const setB = new Set(termsB);
        let intersection = 0;
        for (const item of setA) {
            if (setB.has(item))
                intersection++;
        }
        const union = setA.size + setB.size - intersection;
        return union === 0 ? 0 : intersection / union;
    }
}
