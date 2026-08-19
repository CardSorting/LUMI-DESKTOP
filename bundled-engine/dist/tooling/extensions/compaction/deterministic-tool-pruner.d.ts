import type { IDeterministicToolPruner, ToolPruningPolicy } from "../../../core/contracts/compression.contracts.js";
/**
 * Deterministic Tool Output Pruner.
 *
 * AST-aware and structure-preserving pruner for noisy tool outputs. Strips massive
 * binary/base64 payloads, collapses repetitive log dumps, and truncates long traces
 * while strictly preserving exit codes, error headings, and JSON structures.
 */
export declare class DeterministicToolPruner implements IDeterministicToolPruner {
    private readonly defaultPolicy;
    constructor(policy?: Partial<ToolPruningPolicy>);
    pruneToolResult(rawOutput: string, policyOverride?: Partial<ToolPruningPolicy>): {
        prunedText: string;
        originalChars: number;
        prunedChars: number;
        wasPruned: boolean;
    };
}
