/**
 * DynamicModelCache.
 * Absorbed from packages/catalog/src/model-cache.ts (Pass 32 / ADR-012).
 *
 * Caches model catalog queries per provider with configurable TTL expiration.
 */
export class DynamicModelCache {
    cache = new Map();
    setCachedModels(provider, models, ttlMs = 3600_000) {
        this.cache.set(provider.toLowerCase(), {
            provider,
            models,
            cachedAt: Date.now(),
            ttlMs,
        });
    }
    getCachedModels(provider) {
        const entry = this.cache.get(provider.toLowerCase());
        if (!entry)
            return null;
        if (Date.now() - entry.cachedAt > entry.ttlMs) {
            this.cache.delete(provider.toLowerCase());
            return null;
        }
        return entry.models;
    }
    clear() {
        this.cache.clear();
    }
}
