/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 119: Broccoli Tool Circuit Breaker & Token Bucket Rate Governor
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/policy).
 * Circuit breaker auto-trips on repeated tool failure loops. Rate governor enforces
 * token-per-minute limits. Zero external dependencies.
 */
export type CircuitState = "closed" | "open" | "half_open";
export interface CircuitStatus {
    toolName: string;
    state: CircuitState;
    consecutiveFailures: number;
    lastTripTime?: number;
}
export declare class BroccoliCircuitBreaker {
    private readonly failureThreshold;
    private readonly cooldownMs;
    private readonly toolFailures;
    private readonly toolTripTimes;
    constructor(failureThreshold?: number, cooldownMs?: number);
    /**
     * Evaluates if a tool can be safely executed under circuit state rules.
     */
    canExecute(toolName: string): boolean;
    /**
     * Records a tool execution failure and trips the circuit if threshold exceeded.
     */
    recordFailure(toolName: string): void;
    /**
     * Records a tool execution success, resetting failure counters.
     */
    recordSuccess(toolName: string): void;
    /**
     * Returns circuit status metrics for a tool.
     */
    getStatus(toolName: string): CircuitStatus;
}
import { BroccoliTokenEstimator } from "./broccolidb-token-estimator.js";
/**
 * Token Bucket Rate Governor managing execution token allocation and backpressure.
 */
export declare class TokenBucketRateGovernor {
    private readonly capacity;
    private readonly fillRatePerSec;
    private tokens;
    private lastRefill;
    readonly tokenEstimator: BroccoliTokenEstimator;
    constructor(capacity?: number, fillRatePerSec?: number);
    private refill;
    /**
     * Consumes tokens if available, returning true if allowed.
     */
    consume(cost?: number): boolean;
    /**
     * Returns current token count.
     */
    getAvailableTokens(): number;
}
