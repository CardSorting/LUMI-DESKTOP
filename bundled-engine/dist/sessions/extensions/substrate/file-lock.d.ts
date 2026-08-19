/**
 * FileLockManager & LruCache.
 * Absorbed from packages/utils (Pass 20 / ADR-012).
 *
 * Provides atomic file lock lease locks and an LRU cache for frame snapshot caching.
 */
export declare class FileLockManager {
    private readonly lockedPaths;
    acquireLock(filePath: string): Promise<boolean>;
    releaseLock(filePath: string): Promise<void>;
}
export declare class LruCache<K, V> {
    private readonly cache;
    private readonly capacity;
    constructor(capacity?: number);
    get(key: K): V | undefined;
    set(key: K, value: V): void;
    size(): number;
}
