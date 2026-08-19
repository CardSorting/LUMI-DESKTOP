/**
 * MicrosecondTimingBuffer.
 * Absorbed from packages/utils/src/timing-buffer.ts (Pass 53 / ADR-012).
 *
 * Microsecond precision timing buffer aggregating telemetry measurements.
 */
export class MicrosecondTimingBuffer {
    buffer = [];
    maxBufferSize;
    constructor(maxBufferSize = 100) {
        this.maxBufferSize = maxBufferSize;
    }
    record(name, durationMs) {
        if (this.buffer.length >= this.maxBufferSize) {
            this.buffer.shift(); // Evict oldest
        }
        this.buffer.push({
            name,
            durationMs,
            timestamp: Date.now(),
        });
    }
    flush() {
        return this.buffer.splice(0, this.buffer.length);
    }
    getMeasurements() {
        return this.buffer;
    }
}
