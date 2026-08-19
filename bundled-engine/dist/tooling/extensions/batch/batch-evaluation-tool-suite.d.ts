/**
 * batch-evaluation-tool-suite.ts
 *
 * Model tool surface for the Batch Evaluation, SWE Benchmark Runner & Dataset Orchestration Subsystem:
 * 30 specialized model tools for run creation, task enqueueing, automated grading,
 * multi-criteria swimlanes, natural query DSL, and interactive exports (Phase 84 / ADR-036).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { BatchEvaluationSupervisor } from "../../../agents/extensions/batch/batch-evaluation-supervisor.js";
import { BroccoliBatchSubstrate } from "../../../sessions/extensions/batch/broccoli-batch-substrate.js";
import { DeterministicBatchEvaluator } from "./deterministic-batch-evaluator.js";
export declare class BatchEvaluationToolSuite {
    private readonly supervisor;
    private readonly substrate;
    private readonly evaluator;
    private readonly snapshotManager;
    constructor(supervisor?: BatchEvaluationSupervisor, substrate?: BroccoliBatchSubstrate, evaluator?: DeterministicBatchEvaluator);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>, _cwd?: string): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
