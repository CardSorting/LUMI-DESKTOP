/**
 * broccoli-learning-substrate.ts
 *
 * In-memory zero-GC Broccolidb storage layer for semantic knowledge nodes,
 * associative relationship edges, and user preferences (Phase 76 / ADR-028).
 */
import type { IBroccoliLearningSubstrate, KnowledgeGraphSnapshot, KnowledgeNode, MemoryAuditRow, MemoryBulkMutationResult, MemoryDslQueryFilter, MemoryGroupBy, MemoryGroupedLane, MemoryHealthAuditReport, MemoryMetricsReport, MemoryQueryOptions, MemoryRecallResult, MemorySortBy, MemorySortDirection } from "../../../core/contracts/memory-curator.contracts.js";
import { SemanticKnowledgeGraph } from "./semantic-knowledge-graph.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliLearningSubstrate implements IBroccoliLearningSubstrate {
    private readonly graph;
    private readonly auditLogs;
    private totalRemembered;
    private totalForgotten;
    private totalRecalls;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private nodesTable?;
    private edgesTable?;
    private recallsTable?;
    private auditsTable?;
    constructor(graph?: SemanticKnowledgeGraph, dbKernel?: IBroccoliDatabaseKernel);
    private initBroccoliDbTables;
    getGraph(): SemanticKnowledgeGraph;
    rememberNode(node: KnowledgeNode): void;
    forgetNode(id: string): boolean;
    getNode(nodeId: string): KnowledgeNode | undefined;
    recordAccess(id: string): KnowledgeNode | undefined;
    linkNodes(source: string, target: string, relation: string, weight?: number): void;
    queryMemory(options: MemoryQueryOptions): readonly MemoryRecallResult[];
    recordAudit(action: string, targetId: string, reason: string): void;
    getAuditLogs(limit?: number): readonly MemoryAuditRow[];
    auditMemoryHealth(): MemoryHealthAuditReport;
    getMemoryMetrics(): MemoryMetricsReport;
    getGroupedMemories(groupBy?: MemoryGroupBy, sortBy?: MemorySortBy, direction?: MemorySortDirection): readonly MemoryGroupedLane[];
    parseDslQuery(rawQuery: string): MemoryDslQueryFilter;
    queryMemoryDsl(query: MemoryDslQueryFilter | string): readonly KnowledgeNode[];
    bulkConsolidate(nodeIds: readonly string[], primaryLabel?: string): MemoryBulkMutationResult;
    private recordUndo;
    undo(): boolean;
    redo(): boolean;
    exportSnapshot(): KnowledgeGraphSnapshot;
    captureSnapshot(): KnowledgeGraphSnapshot;
    importSnapshot(snapshot: KnowledgeGraphSnapshot): void;
    restoreSnapshot(snapshot: KnowledgeGraphSnapshot): void;
    getMetrics(): {
        totalRemembered: number;
        totalForgotten: number;
        totalRecalls: number;
        activeNodes: number;
        activeEdges: number;
        totalEdges: number;
    };
    clear(): void;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportInteractiveHtmlView(): string;
}
