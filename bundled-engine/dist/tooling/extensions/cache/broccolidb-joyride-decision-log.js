/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 176: Zero-Dependency Broccoli JoyRide Decision Log
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/src/core/joyride/JoyRideDecisionLog.ts.
 * Maintains a bounded in-process ring-buffer log of cache decisions (hit, miss, evicted, degraded),
 * enabling zero-GC Maintainer diagnostics and high-resolution audit trails. Zero external npm dependencies.
 */
export class BroccoliJoyRideDecisionLog {
    maxCapacity;
    decisions = [];
    constructor(maxCapacity = 128) {
        this.maxCapacity = maxCapacity;
    }
    /**
     * Records a new cache decision into the bounded ring buffer.
     */
    recordDecision(key, decision, reason) {
        const entry = {
            auditEventId: `audit_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
            key,
            decision,
            timestamp: Date.now(),
            reason,
        };
        this.decisions.push(entry);
        if (this.decisions.length > this.maxCapacity) {
            this.decisions.splice(0, this.decisions.length - this.maxCapacity);
        }
        return entry;
    }
    /**
     * Returns recent decision log entries up to specified limit.
     */
    getDecisionLog(limit = 32) {
        return this.decisions.slice(-limit);
    }
    /**
     * Explains a specific decision by audit event ID.
     */
    explainDecision(auditEventId) {
        return this.decisions.find((d) => d.auditEventId === auditEventId);
    }
    /**
     * Returns total log length.
     */
    size() {
        return this.decisions.length;
    }
    /**
     * Clears decision log.
     */
    clear() {
        this.decisions.length = 0;
    }
}
