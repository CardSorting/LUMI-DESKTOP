/**
 * broccoli-audio-container-substrate.ts
 *
 * In-memory Broccolidb repository maintaining audio cache records, audio payload blobs,
 * container sniffer metrics, and repaired format ledgers (Phase 114 / ADR-090 / Target #47).
 */
import type { AudioCacheEntry, AudioWorkspaceSnapshot } from "../../../core/contracts/audio-container.contracts.js";
export declare class BroccoliAudioContainerSubstrate {
    private readonly cache;
    private totalSniffs;
    private totalRepairs;
    private totalCachedBytes;
    putCacheEntry(entry: AudioCacheEntry): void;
    getCacheEntry(cacheKey: string): AudioCacheEntry | undefined;
    hasCacheEntry(cacheKey: string): boolean;
    listCacheEntries(): readonly AudioCacheEntry[];
    deleteCacheEntry(cacheKey: string): boolean;
    recordSniff(): void;
    recordRepair(): void;
    getMetrics(): {
        totalSniffs: number;
        totalRepairs: number;
        totalCachedBytes: number;
        cacheEntryCount: number;
    };
    createSnapshot(snapshotId: string): AudioWorkspaceSnapshot;
    restoreSnapshot(snapshot: AudioWorkspaceSnapshot): void;
    clear(): void;
}
