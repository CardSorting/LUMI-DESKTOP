/**
 * context-compression-supervisor.ts
 *
 * Master Context Compression Supervisor orchestrating trajectory compaction,
 * deterministic tool output pruning, token budget governance, and rollback recovery (Phase 86 / ADR-038).
 */
import { BroccoliCompressionSubstrate } from "../../../sessions/extensions/compaction/broccoli-compression-substrate.js";
import { HeadTailBudgetGovernor } from "../../../tooling/extensions/compaction/head-tail-budget-governor.js";
import { DeterministicToolPruner } from "../../../tooling/extensions/compaction/deterministic-tool-pruner.js";
import { TrajectoryCompactorEngine } from "./trajectory-compactor-engine.js";
export class ContextCompressionSupervisor {
    substrate;
    budgetGovernor;
    toolPruner;
    compactorEngine;
    constructor(substrate, budgetGovernor, toolPruner, compactorEngine) {
        this.substrate = substrate ?? new BroccoliCompressionSubstrate();
        this.budgetGovernor = budgetGovernor ?? new HeadTailBudgetGovernor();
        this.toolPruner = toolPruner ?? new DeterministicToolPruner();
        this.compactorEngine = compactorEngine ?? new TrajectoryCompactorEngine(this.substrate, this.budgetGovernor, this.toolPruner);
    }
    /**
     * Compacts a multi-turn trajectory according to the allocated token budget.
     */
    compactTrajectory(turns, budget) {
        const fullBudget = this.budgetGovernor.calculateBudget(budget?.totalTokens ?? turns.reduce((acc, t) => acc + Math.ceil(t.content.length / 4), 0), budget?.maxContextLimit);
        return this.compactorEngine.compactTrajectory(turns, fullBudget);
    }
    /**
     * Prunes a noisy tool output string.
     */
    pruneToolResult(rawOutput, policy) {
        const res = this.toolPruner.pruneToolResult(rawOutput, policy);
        this.substrate.recordPrunedOutput(res.originalChars, res.prunedChars, res.wasPruned);
        return res;
    }
    /**
     * Calculates token window budget allocations.
     */
    calculateBudget(totalTokens, maxLimit) {
        return this.budgetGovernor.calculateBudget(totalTokens, maxLimit);
    }
    // ---------------------------------------------------------------------------
    // Queries & Diagnostics
    // ---------------------------------------------------------------------------
    getSummary(id) {
        return this.substrate.getSummary(id);
    }
    listSummaries(limit = 20) {
        return this.substrate.listSummaries(limit);
    }
    getLatestSummary() {
        return this.substrate.getLatestSummary();
    }
    auditHealth() {
        return this.substrate.auditHealth();
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    getGroupedSummaries(groupBy, sortBy, direction) {
        return this.substrate.getGroupedSummaries(groupBy, sortBy, direction);
    }
    queryDsl(query) {
        return this.substrate.querySummariesDsl(query);
    }
    bulkPurge(summaryIds) {
        return this.substrate.bulkPurgeSummaries(summaryIds);
    }
    getStats() {
        return this.substrate.exportSnapshot();
    }
    undo() {
        return this.substrate.undo();
    }
    redo() {
        return this.substrate.redo();
    }
    exportHtml() {
        return this.substrate.exportInteractiveHtmlView();
    }
    exportMarkdown() {
        return this.substrate.exportMarkdownReport();
    }
    exportCsv() {
        return this.substrate.exportCsvReport();
    }
    getSubstrate() {
        return this.substrate;
    }
    getBudgetGovernor() {
        return this.budgetGovernor;
    }
    getToolPruner() {
        return this.toolPruner;
    }
    getCompactorEngine() {
        return this.compactorEngine;
    }
}
