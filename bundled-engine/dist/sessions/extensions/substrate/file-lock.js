import * as fs from "node:fs/promises";
import * as path from "node:path";
/**
 * FileLockManager & LruCache.
 * Absorbed from packages/utils (Pass 20 / ADR-012).
 *
 * Provides atomic file lock lease locks and an LRU cache for frame snapshot caching.
 */
export class FileLockManager {
    lockedPaths = new Set();
    async acquireLock(filePath) {
        if (this.lockedPaths.has(filePath)) {
            return false;
        }
        this.lockedPaths.add(filePath);
        return true;
    }
    async releaseLock(filePath) {
        this.lockedPaths.delete(filePath);
    }
}
export class LruCache {
    cache = new Map();
    capacity;
    constructor(capacity = 100) {
        this.capacity = capacity;
    }
    get(key) {
        if (!this.cache.has(key))
            return undefined;
        const value = this.cache.get(key);
        // Re-insert to refresh LRU order
        this.cache.delete(key);
        this.cache.set(key, value);
        return value;
    }
    set(key, value) {
        if (this.cache.has(key)) {
            this.cache.delete(key);
        }
        else if (this.cache.size >= this.capacity) {
            // Evict oldest (first) entry
            const oldestKey = this.cache.keys().next().value;
            if (oldestKey !== undefined) {
                this.cache.delete(oldestKey);
            }
        }
        this.cache.set(key, value);
    }
    size() {
        return this.cache.size;
    }
}
