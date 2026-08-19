/**
 * context-compression-supervisor.ts
 *
 * Master Context Compression Supervisor orchestrating trajectory compaction,
 * deterministic tool output pruning, token budget governance, and rollback recovery (Phase 86 / ADR-038).
 */
import type { CompressedTurnSummary, CompressionBulkMutationResult, CompressionDslQueryFilter, CompressionGroupBy, CompressionGroupedLane, CompressionHealthAuditReport, CompressionMetricsReport, CompressionSortBy, CompressionSortDirection, CompressionStateSnapshot, TokenWindowBudget, ToolPruningPolicy } from "../../../core/contracts/compression.contracts.js";
import { BroccoliCompressionSubstrate } from "../../../sessions/extensions/compaction/broccoli-compression-substrate.js";
import { HeadTailBudgetGovernor } from "../../../tooling/extensions/compaction/head-tail-budget-governor.js";
import { DeterministicToolPruner } from "../../../tooling/extensions/compaction/deterministic-tool-pruner.js";
import { TrajectoryCompactorEngine } from "./trajectory-compactor-engine.js";
export declare class ContextCompressionSupervisor {
    private readonly substrate;
    private readonly budgetGovernor;
    private readonly toolPruner;
    private readonly compactorEngine;
    constructor(substrate?: BroccoliCompressionSubstrate, budgetGovernor?: HeadTailBudgetGovernor, toolPruner?: DeterministicToolPruner, compactorEngine?: TrajectoryCompactorEngine);
    /**
     * Compacts a multi-turn trajectory according to the allocated token budget.
     */
    compactTrajectory(turns: readonly {
        turnIndex: number;
        role: string;
        content: string;
    }[], budget?: Partial<TokenWindowBudget>): {
        compactedTurns: readonly {
            turnIndex: number;
            role: string;
            content: string;
        }[];
        summary?: CompressedTurnSummary;
        tokensSaved: number;
    };
    /**
     * Prunes a noisy tool output string.
     */
    pruneToolResult(rawOutput: string, policy?: Partial<ToolPruningPolicy>): {
        prunedText: string;
        originalChars: number;
        prunedChars: number;
        wasPruned: boolean;
    };
    /**
     * Calculates token window budget allocations.
     */
    calculateBudget(totalTokens: number, maxLimit?: number): TokenWindowBudget;
    getSummary(id: string): CompressedTurnSummary | undefined;
    listSummaries(limit?: number): readonly CompressedTurnSummary[];
    getLatestSummary(): CompressedTurnSummary | undefined;
    auditHealth(): CompressionHealthAuditReport;
    getMetrics(): CompressionMetricsReport;
    getGroupedSummaries(groupBy?: CompressionGroupBy, sortBy?: CompressionSortBy, direction?: CompressionSortDirection): readonly CompressionGroupedLane[];
    queryDsl(query: CompressionDslQueryFilter | string): readonly CompressedTurnSummary[];
    bulkPurge(summaryIds: readonly string[]): CompressionBulkMutationResult;
    getStats(): CompressionStateSnapshot;
    undo(): boolean;
    redo(): boolean;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
    getSubstrate(): BroccoliCompressionSubstrate;
    getBudgetGovernor(): HeadTailBudgetGovernor;
    getToolPruner(): DeterministicToolPruner;
    getCompactorEngine(): TrajectoryCompactorEngine;
}
