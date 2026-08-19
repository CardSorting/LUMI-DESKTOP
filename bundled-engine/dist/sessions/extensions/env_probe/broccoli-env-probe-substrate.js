/**
 * broccoli-env-probe-substrate.ts
 *
 * In-memory Broccolidb repository for caching toolchain probe descriptors,
 * configuration, metrics, and diagnostic anomalies (Phase 134 / ADR-110 / Target #67).
 */
import { DEFAULT_ENV_PROBE_CONFIG } from "../../../core/contracts/env-probe.contracts.js";
export class BroccoliEnvProbeSubstrate {
    config = { ...DEFAULT_ENV_PROBE_CONFIG };
    cachedProbe;
    metrics = {
        totalProbesRun: 0,
        cacheHits: 0,
        anomaliesDetected: 0,
        promptHintsGenerated: 0,
        lastProbeDurationMs: 0,
    };
    setConfig(config) {
        this.config = { ...this.config, ...config };
    }
    getConfig() {
        return { ...this.config };
    }
    setCachedProbe(probe) {
        this.cachedProbe = { ...probe };
        this.metrics.totalProbesRun++;
        this.metrics.lastProbeDurationMs = probe.probeDurationMs;
        this.metrics.anomaliesDetected += probe.detectedAnomalies.length;
    }
    getCachedProbe() {
        if (this.cachedProbe) {
            this.metrics.cacheHits++;
            return { ...this.cachedProbe };
        }
        return undefined;
    }
    invalidateCache() {
        this.cachedProbe = undefined;
    }
    recordPromptHintGenerated() {
        this.metrics.promptHintsGenerated++;
    }
    getMetrics() {
        return { ...this.metrics };
    }
    // Snapshot & Rollback
    createSnapshot(snapshotId) {
        return {
            snapshotId,
            timestamp: Date.now(),
            config: this.getConfig(),
            cachedProbe: this.cachedProbe ? { ...this.cachedProbe } : undefined,
            metrics: this.getMetrics(),
        };
    }
    restoreSnapshot(snapshot) {
        this.config = { ...snapshot.config };
        this.cachedProbe = snapshot.cachedProbe ? { ...snapshot.cachedProbe } : undefined;
        this.metrics = { ...snapshot.metrics };
    }
    clear() {
        this.config = { ...DEFAULT_ENV_PROBE_CONFIG };
        this.cachedProbe = undefined;
        this.metrics = {
            totalProbesRun: 0,
            cacheHits: 0,
            anomaliesDetected: 0,
            promptHintsGenerated: 0,
            lastProbeDurationMs: 0,
        };
    }
}
