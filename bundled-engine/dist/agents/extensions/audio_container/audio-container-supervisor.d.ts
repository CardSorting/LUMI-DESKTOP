/**
 * audio-container-supervisor.ts
 *
 * Master supervisor coordinating audio container sniffing, format repair,
 * in-memory audio caching, and metadata tracking (Phase 114 / ADR-090 / Target #47).
 */
import type { BroccoliAudioContainerSubstrate } from "../../../sessions/extensions/audio_container/broccoli-audio-container-substrate.js";
import type { DeterministicAudioSniffer } from "./deterministic-audio-sniffer.js";
import type { AudioCacheEntry, AudioSniffResult } from "../../../core/contracts/audio-container.contracts.js";
export declare class AudioContainerSupervisor {
    private readonly substrate;
    private readonly sniffer;
    constructor(substrate: BroccoliAudioContainerSubstrate, sniffer: DeterministicAudioSniffer);
    /**
     * Sniff raw audio buffer or base64 string.
     */
    sniffAudio(data: Uint8Array | Buffer | string, claimedPathOrExt?: string): AudioSniffResult;
    /**
     * Repair filename extension based on actual binary content.
     */
    repairFilename(data: Uint8Array | Buffer | string, filename: string): string;
    /**
     * Cache audio payload with container verification and repair.
     */
    cacheAudio(params: {
        pathOrUrl: string;
        data: Uint8Array | Buffer | string;
        metadata?: Record<string, unknown>;
    }): AudioCacheEntry;
    getCacheEntry(cacheKey: string): AudioCacheEntry | undefined;
    listCacheEntries(): readonly AudioCacheEntry[];
    deleteCacheEntry(cacheKey: string): boolean;
    getMetrics(): {
        totalSniffs: number;
        totalRepairs: number;
        totalCachedBytes: number;
        cacheEntryCount: number;
    };
    clear(): void;
}
