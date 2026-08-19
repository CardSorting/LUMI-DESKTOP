/**
 * broccoli-transcription-substrate.ts
 *
 * In-memory Broccolidb repository storing audio SHA-256 hash transcript cache ledgers,
 * provider usage metrics, and diarization segment records (Phase 124 / ADR-100 / Target #57).
 */
import { DEFAULT_TRANSCRIPTION_CONFIG } from "../../../core/contracts/transcription.contracts.js";
export class BroccoliTranscriptionSubstrate {
    config = { ...DEFAULT_TRANSCRIPTION_CONFIG };
    cache = new Map();
    totalTranscriptions = 0;
    totalAudioDurationMs = 0;
    cacheHits = 0;
    cacheMisses = 0;
    providerUsage = new Map();
    setConfig(config) {
        this.config = { ...this.config, ...config };
    }
    getConfig() {
        return { ...this.config };
    }
    getCachedTranscript(audioHash) {
        const record = this.cache.get(audioHash);
        if (!record) {
            this.cacheMisses++;
            return undefined;
        }
        this.cacheHits++;
        record.hitCount++;
        return {
            ...record.result,
            cached: true,
        };
    }
    storeTranscript(audioHash, result) {
        this.totalTranscriptions++;
        this.totalAudioDurationMs += result.durationMs;
        const count = this.providerUsage.get(result.provider) ?? 0;
        this.providerUsage.set(result.provider, count + 1);
        this.cache.set(audioHash, {
            audioHash,
            result: { ...result, cached: false },
            timestamp: Date.now(),
            hitCount: 1,
        });
    }
    hasCachedTranscript(audioHash) {
        return this.cache.has(audioHash);
    }
    getCacheRecord(audioHash) {
        const rec = this.cache.get(audioHash);
        return rec ? { ...rec } : undefined;
    }
    getAllCacheRecords() {
        return Array.from(this.cache.values());
    }
    getMetrics() {
        const providerUsageObj = {};
        for (const [provider, count] of this.providerUsage.entries()) {
            providerUsageObj[provider] = count;
        }
        return {
            totalTranscriptions: this.totalTranscriptions,
            totalAudioDurationMs: this.totalAudioDurationMs,
            cacheHits: this.cacheHits,
            cacheMisses: this.cacheMisses,
            providerUsage: providerUsageObj,
        };
    }
    // Snapshot & Rollback
    createSnapshot(snapshotId) {
        return {
            snapshotId,
            timestamp: Date.now(),
            cache: Array.from(this.cache.values()).map((rec) => ({
                ...rec,
                result: { ...rec.result },
            })),
            metrics: this.getMetrics(),
        };
    }
    restoreSnapshot(snapshot) {
        this.cache.clear();
        for (const rec of snapshot.cache) {
            this.cache.set(rec.audioHash, {
                ...rec,
                result: { ...rec.result },
            });
        }
        this.totalTranscriptions = snapshot.metrics.totalTranscriptions;
        this.totalAudioDurationMs = snapshot.metrics.totalAudioDurationMs;
        this.cacheHits = snapshot.metrics.cacheHits;
        this.cacheMisses = snapshot.metrics.cacheMisses;
        this.providerUsage.clear();
        for (const [p, count] of Object.entries(snapshot.metrics.providerUsage)) {
            this.providerUsage.set(p, count);
        }
    }
    clear() {
        this.cache.clear();
        this.totalTranscriptions = 0;
        this.totalAudioDurationMs = 0;
        this.cacheHits = 0;
        this.cacheMisses = 0;
        this.providerUsage.clear();
    }
}
