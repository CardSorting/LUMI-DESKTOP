import type { ModelSpecs } from "./model-catalog.js";
export interface CachedModelList {
    provider: string;
    models: ModelSpecs[];
    cachedAt: number;
    ttlMs: number;
}
/**
 * DynamicModelCache.
 * Absorbed from packages/catalog/src/model-cache.ts (Pass 32 / ADR-012).
 *
 * Caches model catalog queries per provider with configurable TTL expiration.
 */
export declare class DynamicModelCache {
    private readonly cache;
    setCachedModels(provider: string, models: ModelSpecs[], ttlMs?: number): void;
    getCachedModels(provider: string): ModelSpecs[] | null;
    clear(): void;
}
