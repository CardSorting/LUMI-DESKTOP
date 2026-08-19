/**
 * cost-governance-supervisor.ts
 *
 * Master Cost Governance Supervisor coordinating pre-flight budget verification,
 * live token accumulation, and hard-cap ceiling enforcement (Phase 90 / ADR-042).
 */
import type { BudgetCapConfig, CostGovernanceResult, CostGovernanceWorkspaceSnapshot, TokenUsageLedgerEntry } from "../../../core/contracts/cost-governance.contracts.js";
import { DeterministicCostGovernor } from "../../../tooling/extensions/cost/deterministic-cost-governor.js";
import { BroccoliCostSubstrate } from "../../../sessions/extensions/cost/broccoli-cost-substrate.js";
export declare class CostGovernanceSupervisor {
    private governor;
    private substrate;
    private budgetCap;
    constructor(governor: DeterministicCostGovernor, substrate: BroccoliCostSubstrate, budgetCap?: BudgetCapConfig);
    /**
     * Sets or updates the active budget cap.
     */
    setBudgetCap(config: BudgetCapConfig): void;
    /**
     * Evaluates pre-flight budget eligibility before model dispatch.
     */
    evaluatePreFlight(estimatedPromptTokens: number, estimatedCompletionTokens: number, modelId: string): CostGovernanceResult;
    /**
     * Records completed turn token usage.
     */
    recordTurn(turnIndex: number, modelId: string, promptTokens: number, completionTokens: number, cachedPromptTokens?: number): TokenUsageLedgerEntry;
    /**
     * Returns workspace stats.
     */
    getStats(): CostGovernanceWorkspaceSnapshot;
    /**
     * Returns historical turn usage ledger.
     */
    listLedger(limit?: number): readonly TokenUsageLedgerEntry[];
}
