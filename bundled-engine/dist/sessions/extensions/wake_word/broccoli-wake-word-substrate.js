/**
 * broccoli-wake-word-substrate.ts
 *
 * In-memory Broccolidb repository storing active wake-word detector state,
 * trigger events, acoustic frame statistics, and detection metrics
 * (Phase 121 / ADR-097 / Target #54).
 */
import { DEFAULT_WAKE_WORD_CONFIG } from "../../../core/contracts/wake-word.contracts.js";
export class BroccoliWakeWordSubstrate {
    state = "idle";
    config = { ...DEFAULT_WAKE_WORD_CONFIG };
    history = [];
    framesProcessed = 0;
    triggersCount = 0;
    falsePositiveRejections = 0;
    totalRmsAccumulated = 0;
    silentFramesCount = 0;
    setState(state) {
        this.state = state;
    }
    getState() {
        return this.state;
    }
    setConfig(config) {
        this.config = { ...this.config, ...config };
    }
    getConfig() {
        return { ...this.config };
    }
    recordFrame(result) {
        this.framesProcessed++;
        this.totalRmsAccumulated += result.rmsEnergy;
        if (result.silent) {
            this.silentFramesCount++;
        }
        if (result.triggered) {
            this.triggersCount++;
            this.history.push(result);
            if (this.history.length > 500) {
                this.history.shift();
            }
        }
        else if (result.score >= this.config.sensitivity && result.consecutiveHits < this.config.confirmationFrames) {
            this.falsePositiveRejections++;
        }
    }
    getHistory() {
        return this.history;
    }
    getMetrics() {
        const averageRms = this.framesProcessed > 0 ? this.totalRmsAccumulated / this.framesProcessed : 0;
        return {
            framesProcessed: this.framesProcessed,
            triggersCount: this.triggersCount,
            falsePositiveRejections: this.falsePositiveRejections,
            averageRms: Math.round(averageRms * 100) / 100,
            silentFramesCount: this.silentFramesCount,
        };
    }
    // Snapshot & Rollback
    createSnapshot(snapshotId) {
        return {
            snapshotId,
            timestamp: Date.now(),
            state: this.state,
            config: { ...this.config },
            history: [...this.history],
            metrics: this.getMetrics(),
        };
    }
    restoreSnapshot(snapshot) {
        this.state = snapshot.state;
        this.config = { ...snapshot.config };
        this.history.length = 0;
        this.history.push(...snapshot.history);
        this.framesProcessed = snapshot.metrics.framesProcessed;
        this.triggersCount = snapshot.metrics.triggersCount;
        this.falsePositiveRejections = snapshot.metrics.falsePositiveRejections;
        this.silentFramesCount = snapshot.metrics.silentFramesCount;
        this.totalRmsAccumulated = snapshot.metrics.averageRms * this.framesProcessed;
    }
    clear() {
        this.state = "idle";
        this.history.length = 0;
        this.framesProcessed = 0;
        this.triggersCount = 0;
        this.falsePositiveRejections = 0;
        this.totalRmsAccumulated = 0;
        this.silentFramesCount = 0;
    }
}
