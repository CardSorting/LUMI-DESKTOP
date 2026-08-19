/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 170: Zero-Dependency Broccoli JoyRide Diagnostics
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/src/core/joyride/JoyRideDiagnostics.ts.
 * Provides structured diagnostic telemetry reporting for JoyRide hot-path caches, tracking hit/miss ratios,
 * degraded mode triggers, pressure trim events, and performance indicators. Zero external npm dependencies.
 */
export class BroccoliJoyRideDiagnostics {
    totalRequests = 0;
    hits = 0;
    misses = 0;
    pressureTrimEvents = 0;
    degraded = false;
    degradedReason;
    recordHit() {
        this.totalRequests++;
        this.hits++;
    }
    recordMiss() {
        this.totalRequests++;
        this.misses++;
    }
    recordPressureTrim() {
        this.pressureTrimEvents++;
    }
    setDegraded(isDegraded, reason) {
        this.degraded = isDegraded;
        this.degradedReason = reason;
    }
    buildDiagnosticReport() {
        const hitRatioPercent = this.totalRequests > 0 ? Number(((this.hits / this.totalRequests) * 100).toFixed(2)) : 0;
        return {
            totalRequests: this.totalRequests,
            hits: this.hits,
            misses: this.misses,
            hitRatioPercent,
            pressureTrimEvents: this.pressureTrimEvents,
            degraded: this.degraded,
            degradedReason: this.degradedReason,
        };
    }
}
