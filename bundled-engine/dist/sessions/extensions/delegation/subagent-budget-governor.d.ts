import type { ISubagentBudgetGovernor, SubagentBudget, SwarmTaskManifest } from "../../../core/contracts/delegation.contracts.js";
/**
 * SubagentBudgetGovernor.
 * Absorbed under ADR-015 (AKD-DSO Osmosis Paradigm).
 *
 * Enforces frame-level turn, token, and wall-clock budgets for autonomous subagents,
 * failing closed whenever resource thresholds are exceeded.
 */
export declare class SubagentBudgetGovernor implements ISubagentBudgetGovernor {
    private readonly budgets;
    allocateBudget(taskManifest: SwarmTaskManifest): SubagentBudget;
    consumeTurn(taskId: string, tokensUsed?: number): {
        allowed: boolean;
        remainingBudget: SubagentBudget;
        reason?: string;
    };
    getBudget(taskId: string): SubagentBudget | undefined;
    reclaimBudget(taskId: string): void;
}
