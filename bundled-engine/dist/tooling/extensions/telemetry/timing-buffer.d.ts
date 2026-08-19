export interface TimingMeasurement {
    name: string;
    durationMs: number;
    timestamp: number;
}
/**
 * MicrosecondTimingBuffer.
 * Absorbed from packages/utils/src/timing-buffer.ts (Pass 53 / ADR-012).
 *
 * Microsecond precision timing buffer aggregating telemetry measurements.
 */
export declare class MicrosecondTimingBuffer {
    private readonly buffer;
    private readonly maxBufferSize;
    constructor(maxBufferSize?: number);
    record(name: string, durationMs: number): void;
    flush(): TimingMeasurement[];
    getMeasurements(): readonly TimingMeasurement[];
}
