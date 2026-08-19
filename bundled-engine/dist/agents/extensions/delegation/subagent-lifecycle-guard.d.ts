import type { SwarmTaskManifest } from "../../../core/contracts/delegation.contracts.js";
/**
 * SubagentLifecycleGuard.
 * Absorbed under ADR-015 (AKD-DSO Osmosis Paradigm).
 *
 * Enforces delegation tree depth boundaries, prevents recursion deadlocks,
 * and strips forbidden interactive tools from subagent execution contexts.
 */
export declare class SubagentLifecycleGuard {
    private readonly maxAllowedDepth;
    private readonly forbiddenSubagentTools;
    /**
     * Validates whether a subagent task can be safely spawned.
     */
    canSpawnSubagent(manifest: SwarmTaskManifest): {
        allowed: boolean;
        reason?: string;
    };
    /**
     * Filters and sanitizes the toolset available to a delegated subagent.
     */
    filterSubagentTools(tools: readonly string[]): readonly string[];
    /**
     * Sanitizes subagent summary text before merging into the parent context.
     */
    sanitizeSubagentOutput(output: string): string;
}
