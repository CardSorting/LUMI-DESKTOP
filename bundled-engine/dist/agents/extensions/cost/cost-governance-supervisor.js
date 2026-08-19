/**
 * cost-governance-supervisor.ts
 *
 * Master Cost Governance Supervisor coordinating pre-flight budget verification,
 * live token accumulation, and hard-cap ceiling enforcement (Phase 90 / ADR-042).
 */
import { DeterministicCostGovernor } from "../../../tooling/extensions/cost/deterministic-cost-governor.js";
import { BroccoliCostSubstrate } from "../../../sessions/extensions/cost/broccoli-cost-substrate.js";
export class CostGovernanceSupervisor {
    governor;
    substrate;
    budgetCap;
    constructor(governor, substrate, budgetCap = { hardCapEnforced: false }) {
        this.governor = governor;
        this.substrate = substrate;
        this.budgetCap = budgetCap;
    }
    /**
     * Sets or updates the active budget cap.
     */
    setBudgetCap(config) {
        this.budgetCap = config;
    }
    /**
     * Evaluates pre-flight budget eligibility before model dispatch.
     */
    evaluatePreFlight(estimatedPromptTokens, estimatedCompletionTokens, modelId) {
        const currentCost = this.substrate.getTotalMicroCents();
        const result = this.governor.evaluatePreFlight(estimatedPromptTokens, estimatedCompletionTokens, modelId, currentCost, this.budgetCap);
        if (result.hardCapBreached) {
            this.substrate.setHardCapBreached(true);
        }
        return result;
    }
    /**
     * Records completed turn token usage.
     */
    recordTurn(turnIndex, modelId, promptTokens, completionTokens, cachedPromptTokens = 0) {
        const cost = this.governor.calculateTurnCost(modelId, promptTokens, completionTokens, cachedPromptTokens);
        const entry = {
            turnIndex,
            modelId,
            promptTokens,
            completionTokens,
            cachedPromptTokens,
            estimatedCostMicroCents: cost.costMicroCents,
            estimatedCostUsd: cost.costUsd,
            formattedCostLabel: cost.formattedLabel,
            timestamp: Date.now(),
        };
        this.substrate.recordTurnUsage(entry);
        return entry;
    }
    /**
     * Returns workspace stats.
     */
    getStats() {
        return this.substrate.exportSnapshot();
    }
    /**
     * Returns historical turn usage ledger.
     */
    listLedger(limit = 20) {
        return this.substrate.listLedger(limit);
    }
}
