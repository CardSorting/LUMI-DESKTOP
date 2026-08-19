/**
 * learning-curator-tool-suite.ts
 *
 * Model tool suite exposing continuous memory learning & knowledge graph operations:
 * 30 specialized tools for remembering, recalling, graph traversal, consolidation, decay,
 * audit diagnostics, swimlanes, DSL query, snapshots, and interactive exports (Phase 76 / ADR-028).
 */
import { ContinuousLearningCurator } from "../../../agents/extensions/memory/continuous-learning-curator.js";
import { BroccoliLearningSubstrate } from "../../../sessions/extensions/memory/broccoli-learning-substrate.js";
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
export declare class LearningCuratorToolSuite {
    private readonly curator;
    private readonly substrate;
    private readonly snapshotManager;
    constructor(curator?: ContinuousLearningCurator, substrate?: BroccoliLearningSubstrate);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>, _cwd?: string): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
