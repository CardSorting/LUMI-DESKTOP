/**
 * broccoli-doc-extractor-substrate.ts
 *
 * In-memory Broccolidb repository storing extracted document caches,
 * opaque write block ledgers, and extraction telemetry (Phase 116 / ADR-092 / Target #49).
 */
export class BroccoliDocExtractorSubstrate {
    documentCache = new Map();
    totalExtractions = 0;
    totalCharsExtracted = 0;
    totalOpaqueBlocks = 0;
    // Cache Operations
    recordExtraction(path, format, charCount) {
        this.totalExtractions++;
        this.totalCharsExtracted += charCount;
        this.documentCache.set(path, {
            path,
            format,
            charCount,
            extractedAt: Date.now(),
        });
    }
    getCachedDoc(path) {
        return this.documentCache.get(path);
    }
    hasCachedDoc(path) {
        return this.documentCache.has(path);
    }
    listCachedDocs() {
        return Array.from(this.documentCache.values());
    }
    recordOpaqueBlock() {
        this.totalOpaqueBlocks++;
    }
    getMetrics() {
        return {
            totalExtractions: this.totalExtractions,
            totalCharsExtracted: this.totalCharsExtracted,
            totalOpaqueBlocks: this.totalOpaqueBlocks,
            cacheSize: this.documentCache.size,
        };
    }
    // Snapshot & Rollback
    createSnapshot(snapshotId) {
        return {
            snapshotId,
            timestamp: Date.now(),
            extractedCache: Array.from(this.documentCache.values()),
            metrics: {
                totalExtractions: this.totalExtractions,
                totalCharsExtracted: this.totalCharsExtracted,
                totalOpaqueBlocks: this.totalOpaqueBlocks,
            },
        };
    }
    restoreSnapshot(snapshot) {
        this.documentCache.clear();
        for (const entry of snapshot.extractedCache) {
            this.documentCache.set(entry.path, entry);
        }
        this.totalExtractions = snapshot.metrics.totalExtractions;
        this.totalCharsExtracted = snapshot.metrics.totalCharsExtracted;
        this.totalOpaqueBlocks = snapshot.metrics.totalOpaqueBlocks;
    }
    clear() {
        this.documentCache.clear();
        this.totalExtractions = 0;
        this.totalCharsExtracted = 0;
        this.totalOpaqueBlocks = 0;
    }
}
