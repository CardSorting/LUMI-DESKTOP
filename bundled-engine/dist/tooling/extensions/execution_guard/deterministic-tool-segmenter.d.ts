/**
 * deterministic-tool-segmenter.ts
 *
 * In-memory zero-GC tool batch segmentation planner & loop guardrail engine (Phase 94 / ADR-046 / Target #85).
 */
import type { LoopGuardrailDecision, ToolCallItem, ToolExecutionBatchSegment, ToolExecutionGuardConfig, ToolExecutionGuardMetrics, ToolLoopViolationRecord } from "../../../core/contracts/tool-execution-segment.contracts.js";
export declare class DeterministicToolSegmenter {
    private callHistory;
    private readonly idempotentTools;
    private readonly mutatingTools;
    private config;
    constructor(config?: Partial<ToolExecutionGuardConfig>);
    setConfig(config: Partial<ToolExecutionGuardConfig>): void;
    getConfig(): ToolExecutionGuardConfig;
    registerIdempotentTool(toolName: string): void;
    registerMutatingTool(toolName: string): void;
    /**
     * Identifies if a tool is mutating vs read-only idempotent.
     */
    isMutatingTool(toolName: string): boolean;
    /**
     * Computes a deterministic SHA-256 hash of a tool call and its parameters.
     */
    computeCallHash(toolName: string, parameters: Record<string, unknown>): string;
    /**
     * Plans safe sequential and parallel batch execution segments for an array of tool calls.
     */
    planBatchSegments(toolCalls: readonly ToolCallItem[]): readonly ToolExecutionBatchSegment[];
    /**
     * Evaluates if a proposed tool call violates loop guardrails or exhibits repetitive oscillation.
     */
    evaluateLoopGuardrail(toolName: string, parameters: Record<string, unknown>): LoopGuardrailDecision;
    /**
     * Formatting helpers
     */
    formatSegment(segment: ToolExecutionBatchSegment): string;
    formatLoopDecision(decision: LoopGuardrailDecision): string;
    formatViolationRecord(record: ToolLoopViolationRecord): string;
    formatGuardMetrics(metrics: ToolExecutionGuardMetrics): string;
    /**
     * Clears the active call history.
     */
    clear(): void;
}
