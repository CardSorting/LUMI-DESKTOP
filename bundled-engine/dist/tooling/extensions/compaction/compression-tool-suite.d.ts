/**
 * compression-tool-suite.ts
 *
 * Model tool surface for Context Compression, Token Attention Pruning & Trajectory Compaction:
 * 30 specialized model tools for compacting conversations, pruning tool outputs, calculating budgets,
 * DSL queries, swimlanes, dashboards, and reports (Phase 86 / ADR-038).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { ContextCompressionSupervisor } from "../../../agents/extensions/compaction/context-compression-supervisor.js";
import { BroccoliCompressionSubstrate } from "../../../sessions/extensions/compaction/broccoli-compression-substrate.js";
import { HeadTailBudgetGovernor } from "./head-tail-budget-governor.js";
import { DeterministicToolPruner } from "./deterministic-tool-pruner.js";
import { TrajectoryCompactorEngine } from "../../../agents/extensions/compaction/trajectory-compactor-engine.js";
export declare class CompressionToolSuite {
    private readonly supervisor;
    private readonly substrate;
    private readonly budgetGovernor;
    private readonly toolPruner;
    private readonly compactorEngine;
    private readonly snapshotManager;
    constructor(supervisor?: ContextCompressionSupervisor, substrate?: BroccoliCompressionSubstrate, budgetGovernor?: HeadTailBudgetGovernor, toolPruner?: DeterministicToolPruner, compactorEngine?: TrajectoryCompactorEngine);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>, _cwd?: string): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
