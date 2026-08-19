/**
 * deterministic-cost-governor.ts
 *
 * In-memory zero-GC model pricing catalog and integer micro-cent arithmetic governor (Phase 90 / ADR-042).
 */
import type { BudgetCapConfig, CostGovernanceResult, ModelPricingTier } from "../../../core/contracts/cost-governance.contracts.js";
export declare class DeterministicCostGovernor {
    private pricingCatalog;
    constructor();
    private initDefaultPricingCatalog;
    /**
     * Registers or updates a model pricing tier.
     */
    registerTier(tier: ModelPricingTier): void;
    /**
     * Looks up a model tier or defaults to fallback flat pricing.
     */
    getTier(modelId: string): ModelPricingTier;
    /**
     * Formats a cost amount into a user-facing label with sub-cent honesty (fixes #79220).
     */
    formatCostLabel(amountUsd: number): string;
    /**
     * Calculates turn cost in integer micro-cents (1 USD = 1,000,000 micro-cents) to guarantee zero float drift.
     */
    calculateTurnCost(modelId: string, promptTokens: number, completionTokens: number, cachedPromptTokens?: number): {
        costMicroCents: number;
        costUsd: number;
        formattedLabel: string;
    };
    /**
     * Evaluates pre-flight budget eligibility before model dispatch.
     */
    evaluatePreFlight(estimatedPromptTokens: number, estimatedCompletionTokens: number, modelId: string, currentSessionCostMicroCents: number, config: BudgetCapConfig): CostGovernanceResult;
    /**
     * Resets pricing catalog to default.
     */
    reset(): void;
}
