/**
 * Pass 98: TTSR Coordinator
 * Ingests Time-To-Second-Response (TTSR) telemetry coordination concepts from `packages/coding-agent/src/core/ttsr-coordinator.ts`.
 * Tracks stream latency milestones (TTFB & TTSR) to measure provider response responsiveness.
 */
export class TTSRCoordinator {
    measurements;
    constructor() {
        this.measurements = new Map();
    }
    markStart(turnId) {
        const measurement = {
            turnId,
            startTime: Date.now(),
        };
        this.measurements.set(turnId, measurement);
        return measurement;
    }
    markFirstByte(turnId) {
        const item = this.measurements.get(turnId);
        if (!item)
            return undefined;
        item.firstByteTime = Date.now();
        item.ttfbMs = item.firstByteTime - item.startTime;
        return item.ttfbMs;
    }
    markSecondResponse(turnId) {
        const item = this.measurements.get(turnId);
        if (!item)
            return undefined;
        item.secondResponseTime = Date.now();
        item.ttsrMs = item.secondResponseTime - item.startTime;
        return item.ttsrMs;
    }
    getLatencyStats(turnId) {
        return this.measurements.get(turnId);
    }
}
