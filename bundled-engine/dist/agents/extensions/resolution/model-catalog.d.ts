export interface ModelSpecs {
    modelName: string;
    provider: "openrouter" | "openai-codex" | "ollama" | "anthropic" | "google" | "openai" | "deepseek" | "nous" | "custom";
    contextWindowTokens: number;
    maxOutputTokens: number;
    inputPricePer1M: number;
    outputPricePer1M: number;
    supportsVision: boolean;
    supportsReasoning?: boolean;
    estimatedLatencyMs?: number;
    description?: string;
}
/**
 * ModelCatalog & Context Pricing Registry.
 * Absorbed from packages/catalog (Pass 16 / ADR-012).
 *
 * Maintains model spec definitions, dynamic OpenRouter API auto-population,
 * context window limits, and turn token cost calculations.
 */
export declare class ModelCatalog {
    private readonly catalog;
    private readonly dynamicCache;
    constructor();
    private registerDefaults;
    registerModel(specs: ModelSpecs): void;
    getModelInfo(modelName: string): ModelSpecs;
    /**
     * Dynamically fetches live available models from OpenRouter API (https://openrouter.ai/api/v1/models).
     * Caches response in DynamicModelCache with a 1-hour TTL.
     */
    fetchOpenRouterModels(apiToken?: string): Promise<ModelSpecs[]>;
    private getFallbackOpenRouterModels;
    getAllModels(): ModelSpecs[];
    getModelsForProvider(provider: string): Promise<ModelSpecs[]>;
    calculateTurnCost(modelName: string, inputTokens: number, outputTokens: number): number;
}
