/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 170: Zero-Dependency Broccoli JoyRide Diagnostics
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/src/core/joyride/JoyRideDiagnostics.ts.
 * Provides structured diagnostic telemetry reporting for JoyRide hot-path caches, tracking hit/miss ratios,
 * degraded mode triggers, pressure trim events, and performance indicators. Zero external npm dependencies.
 */
export interface JoyRideDiagnosticMetrics {
    totalRequests: number;
    hits: number;
    misses: number;
    hitRatioPercent: number;
    pressureTrimEvents: number;
    degraded: boolean;
    degradedReason?: string;
}
export declare class BroccoliJoyRideDiagnostics {
    private totalRequests;
    private hits;
    private misses;
    private pressureTrimEvents;
    private degraded;
    private degradedReason?;
    recordHit(): void;
    recordMiss(): void;
    recordPressureTrim(): void;
    setDegraded(isDegraded: boolean, reason?: string): void;
    buildDiagnosticReport(): JoyRideDiagnosticMetrics;
}
