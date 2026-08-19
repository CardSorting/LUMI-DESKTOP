/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 176: Zero-Dependency Broccoli JoyRide Decision Log
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/src/core/joyride/JoyRideDecisionLog.ts.
 * Maintains a bounded in-process ring-buffer log of cache decisions (hit, miss, evicted, degraded),
 * enabling zero-GC Maintainer diagnostics and high-resolution audit trails. Zero external npm dependencies.
 */
export type DecisionType = "hit" | "miss" | "evicted" | "degraded" | "rejected";
export interface JoyRideCacheDecision {
    auditEventId: string;
    key: string;
    decision: DecisionType;
    timestamp: number;
    reason?: string;
}
export declare class BroccoliJoyRideDecisionLog {
    private readonly maxCapacity;
    private readonly decisions;
    constructor(maxCapacity?: number);
    /**
     * Records a new cache decision into the bounded ring buffer.
     */
    recordDecision(key: string, decision: DecisionType, reason?: string): JoyRideCacheDecision;
    /**
     * Returns recent decision log entries up to specified limit.
     */
    getDecisionLog(limit?: number): readonly JoyRideCacheDecision[];
    /**
     * Explains a specific decision by audit event ID.
     */
    explainDecision(auditEventId: string): JoyRideCacheDecision | undefined;
    /**
     * Returns total log length.
     */
    size(): number;
    /**
     * Clears decision log.
     */
    clear(): void;
}
