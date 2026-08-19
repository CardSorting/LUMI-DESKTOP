/**
 * tool-execution-segment.contracts.ts
 *
 * Core data contracts for Deterministic Tool Execution Segmenter,
 * Batch Parallelism Scheduler & Loop-Guardrail Subsystem (Phase 94 / ADR-046 / Phase 130 / ADR-106 / Target #85).
 */
export const DEFAULT_TOOL_EXECUTION_GUARD_CONFIG = {
    maxConsecutiveIdenticalCalls: 3,
    abortThreshold: 5,
    warnThreshold: 2,
    enableParallelBatching: true,
    maxParallelBatchSize: 16,
    failSafeMutatingDefault: true,
};
