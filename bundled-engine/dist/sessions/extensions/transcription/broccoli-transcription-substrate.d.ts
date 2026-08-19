/**
 * broccoli-transcription-substrate.ts
 *
 * In-memory Broccolidb repository storing audio SHA-256 hash transcript cache ledgers,
 * provider usage metrics, and diarization segment records (Phase 124 / ADR-100 / Target #57).
 */
import type { CachedTranscriptRecord, TranscriptionConfig, TranscriptionMetrics, TranscriptionResult, TranscriptionWorkspaceSnapshot } from "../../../core/contracts/transcription.contracts.js";
export declare class BroccoliTranscriptionSubstrate {
    private config;
    private readonly cache;
    private totalTranscriptions;
    private totalAudioDurationMs;
    private cacheHits;
    private cacheMisses;
    private readonly providerUsage;
    setConfig(config: Partial<TranscriptionConfig>): void;
    getConfig(): TranscriptionConfig;
    getCachedTranscript(audioHash: string): TranscriptionResult | undefined;
    storeTranscript(audioHash: string, result: TranscriptionResult): void;
    hasCachedTranscript(audioHash: string): boolean;
    getCacheRecord(audioHash: string): CachedTranscriptRecord | undefined;
    getAllCacheRecords(): readonly CachedTranscriptRecord[];
    getMetrics(): TranscriptionMetrics;
    createSnapshot(snapshotId: string): TranscriptionWorkspaceSnapshot;
    restoreSnapshot(snapshot: TranscriptionWorkspaceSnapshot): void;
    clear(): void;
}
