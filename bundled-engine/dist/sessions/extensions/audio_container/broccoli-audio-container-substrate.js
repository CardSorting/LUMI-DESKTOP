/**
 * broccoli-audio-container-substrate.ts
 *
 * In-memory Broccolidb repository maintaining audio cache records, audio payload blobs,
 * container sniffer metrics, and repaired format ledgers (Phase 114 / ADR-090 / Target #47).
 */
export class BroccoliAudioContainerSubstrate {
    cache = new Map();
    totalSniffs = 0;
    totalRepairs = 0;
    totalCachedBytes = 0;
    // Cache Operations
    putCacheEntry(entry) {
        const prev = this.cache.get(entry.cacheKey);
        if (prev) {
            this.totalCachedBytes -= prev.sizeBytes;
        }
        this.cache.set(entry.cacheKey, entry);
        this.totalCachedBytes += entry.sizeBytes;
    }
    getCacheEntry(cacheKey) {
        return this.cache.get(cacheKey);
    }
    hasCacheEntry(cacheKey) {
        return this.cache.has(cacheKey);
    }
    listCacheEntries() {
        return Array.from(this.cache.values());
    }
    deleteCacheEntry(cacheKey) {
        const entry = this.cache.get(cacheKey);
        if (entry) {
            this.totalCachedBytes -= entry.sizeBytes;
            return this.cache.delete(cacheKey);
        }
        return false;
    }
    // Telemetry & Metrics
    recordSniff() {
        this.totalSniffs++;
    }
    recordRepair() {
        this.totalRepairs++;
    }
    getMetrics() {
        return {
            totalSniffs: this.totalSniffs,
            totalRepairs: this.totalRepairs,
            totalCachedBytes: this.totalCachedBytes,
            cacheEntryCount: this.cache.size,
        };
    }
    // Snapshot & Rollback
    createSnapshot(snapshotId) {
        return {
            snapshotId,
            timestamp: Date.now(),
            cachedEntries: Array.from(this.cache.values()),
            metrics: {
                totalSniffs: this.totalSniffs,
                totalRepairs: this.totalRepairs,
                totalCachedBytes: this.totalCachedBytes,
            },
        };
    }
    restoreSnapshot(snapshot) {
        this.cache.clear();
        this.totalCachedBytes = 0;
        for (const entry of snapshot.cachedEntries) {
            this.cache.set(entry.cacheKey, entry);
            this.totalCachedBytes += entry.sizeBytes;
        }
        this.totalSniffs = snapshot.metrics.totalSniffs;
        this.totalRepairs = snapshot.metrics.totalRepairs;
    }
    clear() {
        this.cache.clear();
        this.totalSniffs = 0;
        this.totalRepairs = 0;
        this.totalCachedBytes = 0;
    }
}
