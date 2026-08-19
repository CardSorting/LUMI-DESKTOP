export interface TTSRMeasurement {
    turnId: string;
    startTime: number;
    firstByteTime?: number;
    secondResponseTime?: number;
    ttfbMs?: number;
    ttsrMs?: number;
}
/**
 * Pass 98: TTSR Coordinator
 * Ingests Time-To-Second-Response (TTSR) telemetry coordination concepts from `packages/coding-agent/src/core/ttsr-coordinator.ts`.
 * Tracks stream latency milestones (TTFB & TTSR) to measure provider response responsiveness.
 */
export declare class TTSRCoordinator {
    private measurements;
    constructor();
    markStart(turnId: string): TTSRMeasurement;
    markFirstByte(turnId: string): number | undefined;
    markSecondResponse(turnId: string): number | undefined;
    getLatencyStats(turnId: string): TTSRMeasurement | undefined;
}
