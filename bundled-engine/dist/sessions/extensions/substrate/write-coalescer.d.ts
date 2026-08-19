/**
 * [LAYER: SESSIONS EXTENSION]
 * Pass 115: Write Coalescing Substrate
 *
 * Provides a high-performance in-memory write-behind buffer. Rapid consecutive write requests
 * targeting session storage paths are merged in memory, content-deduplicated via FNV-1a hashing,
 * and debounced to prevent SSD erosion.
 */
export interface PendingWrite {
    dataSupplier: () => string;
    writeFn?: (filePath: string, data: string) => Promise<void>;
    timer: NodeJS.Timeout;
    debounceMs: number;
    lastEnqueued: number;
}
export interface CoalescerStats {
    pendingCount: number;
    deduplicatedCount: number;
    flushedCount: number;
}
/**
 * Computes pure bitwise FNV-1a fast hash for payload deduplication.
 */
export declare function calculateFastHash(content: string): string;
/**
 * High-performance, in-memory write-behind coalescing buffer.
 */
export declare class WriteCoalescerSubstrate {
    private readonly pendingWrites;
    private readonly lastWrittenHashes;
    private deduplicatedCount;
    private flushedCount;
    /**
     * Schedules a debounced write with payload content-hash deduplication.
     */
    coalesceWrite(filePath: string, dataSupplier: () => string, debounceMs?: number, maxDelayMs?: number): void;
    /**
     * Immediately flushes pending write for a file path if hash differs from last written state.
     */
    flushFileNow(filePath: string): Promise<boolean>;
    /**
     * Flushes all pending write-behind buffers across all files immediately.
     */
    flushAll(): Promise<number>;
    /**
     * Returns current operational metrics.
     */
    getStats(): CoalescerStats;
}
