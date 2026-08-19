/**
 * broccoli-media-source-substrate.ts
 *
 * In-memory Broccolidb repository storing resolved media descriptors,
 * hash audit ledgers, and MIME distribution telemetry (Phase 122 / ADR-098 / Target #55).
 */
import { DEFAULT_MEDIA_SOURCE_CONFIG } from "../../../core/contracts/media-source.contracts.js";
export class BroccoliMediaSourceSubstrate {
    config = { ...DEFAULT_MEDIA_SOURCE_CONFIG };
    history = [];
    mediaCache = new Map();
    totalResolutions = 0;
    totalBytesIngested = 0;
    failedResolutions = 0;
    mimeCounts = new Map();
    setConfig(config) {
        this.config = { ...this.config, ...config };
    }
    getConfig() {
        return { ...this.config };
    }
    recordResolution(media) {
        this.totalResolutions++;
        this.totalBytesIngested += media.sizeBytes;
        this.mediaCache.set(media.sha256, media);
        const count = this.mimeCounts.get(media.mime) ?? 0;
        this.mimeCounts.set(media.mime, count + 1);
        this.history.push(media);
        if (this.history.length > 500) {
            this.history.shift();
        }
    }
    recordFailure() {
        this.failedResolutions++;
    }
    getCachedMedia(sha256) {
        return this.mediaCache.get(sha256);
    }
    getHistory() {
        return this.history;
    }
    getMetrics() {
        const counts = {};
        for (const [mime, cnt] of this.mimeCounts.entries()) {
            counts[mime] = cnt;
        }
        return {
            totalResolutions: this.totalResolutions,
            totalBytesIngested: this.totalBytesIngested,
            mimeCounts: counts,
            failedResolutions: this.failedResolutions,
        };
    }
    // Snapshot & Rollback
    createSnapshot(snapshotId) {
        return {
            snapshotId,
            timestamp: Date.now(),
            history: [...this.history],
            metrics: this.getMetrics(),
        };
    }
    restoreSnapshot(snapshot) {
        this.history.length = 0;
        this.history.push(...snapshot.history);
        this.mediaCache.clear();
        for (const m of snapshot.history) {
            this.mediaCache.set(m.sha256, m);
        }
        this.totalResolutions = snapshot.metrics.totalResolutions;
        this.totalBytesIngested = snapshot.metrics.totalBytesIngested;
        this.failedResolutions = snapshot.metrics.failedResolutions;
        this.mimeCounts.clear();
        for (const [mime, cnt] of Object.entries(snapshot.metrics.mimeCounts)) {
            this.mimeCounts.set(mime, cnt);
        }
    }
    clear() {
        this.history.length = 0;
        this.mediaCache.clear();
        this.mimeCounts.clear();
        this.totalResolutions = 0;
        this.totalBytesIngested = 0;
        this.failedResolutions = 0;
    }
}
