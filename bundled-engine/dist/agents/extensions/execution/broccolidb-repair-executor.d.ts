/**
 * [LAYER: AGENTS EXTENSION]
 * Pass 136: Zero-Dependency Broccoli Repair Mutation Executor
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/orchestration/RepairExecutor.ts).
 * The sole authorized repair mutation path in engine orchestration. All disk writes for code repairs flow
 * through this transactional executor with trace events and resync tracking. Zero external npm dependencies.
 */
import { BroccoliMutationPlanner } from "./broccolidb-mutation-planner.js";
export interface RepairDirective {
    directiveId: string;
    filePath: string;
    action: "replace" | "insert" | "delete";
    content?: string;
    startLine?: number;
    endLine?: number;
}
export interface MutationStep {
    stepId: string;
    directiveId: string;
}
export interface MutationPlan {
    planId: string;
    steps: MutationStep[];
    directives: RepairDirective[];
}
export interface RepairExecution {
    executionId: string;
    planId: string;
    sessionId: string;
    startedAt: number;
    finishedAt?: number;
    appliedSteps: string[];
    skippedSteps: string[];
    status: "running" | "completed" | "failed";
    error?: string;
}
export declare class BroccoliRepairMutationExecutor {
    private readonly workspaceRoot;
    readonly planner: BroccoliMutationPlanner;
    constructor(workspaceRoot?: string);
    /**
     * Applies a single repair directive to disk atomically.
     */
    applyDirective(directive: RepairDirective): Promise<void>;
    /**
     * Executes a complete mutation plan transactionally.
     */
    execute(plan: MutationPlan, sessionId: string): Promise<RepairExecution>;
}
