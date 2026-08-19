export interface ModelTokenPricing {
    inputCostPer1k: number;
    outputCostPer1k: number;
}
export interface AttributionRecord {
    model: string;
    inputTokens: number;
    outputTokens: number;
    estimatedCostUsd: number;
    timestamp: number;
}
export interface AttributionSummary {
    totalInputTokens: number;
    totalOutputTokens: number;
    totalCostUsd: number;
    recordsCount: number;
}
/**
 * Pass 91: Provider Attribution Composer
 * Ingests model provider token attribution & cost estimation concepts from `packages/coding-agent/src/core/provider-attribution.ts`.
 * Tracks token consumption per provider/model and calculates session execution cost summaries.
 */
export declare class ProviderAttributionComposer {
    private records;
    private pricingTable;
    constructor();
    calculateCost(model: string, inputTokens: number, outputTokens: number): number;
    recordUsage(model: string, inputTokens: number, outputTokens: number): AttributionRecord;
    getAttributionSummary(): AttributionSummary;
}
