/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 119: Broccoli Tool Circuit Breaker & Token Bucket Rate Governor
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/policy).
 * Circuit breaker auto-trips on repeated tool failure loops. Rate governor enforces
 * token-per-minute limits. Zero external dependencies.
 */
export class BroccoliCircuitBreaker {
    failureThreshold;
    cooldownMs;
    toolFailures = new Map();
    toolTripTimes = new Map();
    constructor(failureThreshold = 3, cooldownMs = 30000) {
        this.failureThreshold = failureThreshold;
        this.cooldownMs = cooldownMs;
    }
    /**
     * Evaluates if a tool can be safely executed under circuit state rules.
     */
    canExecute(toolName) {
        const tripTime = this.toolTripTimes.get(toolName);
        if (!tripTime)
            return true;
        if (Date.now() - tripTime > this.cooldownMs) {
            // Cooldown expired, move to half-open
            this.toolTripTimes.delete(toolName);
            this.toolFailures.set(toolName, 0);
            return true;
        }
        return false; // Circuit is OPEN
    }
    /**
     * Records a tool execution failure and trips the circuit if threshold exceeded.
     */
    recordFailure(toolName) {
        const count = (this.toolFailures.get(toolName) ?? 0) + 1;
        this.toolFailures.set(toolName, count);
        if (count >= this.failureThreshold) {
            this.toolTripTimes.set(toolName, Date.now());
        }
    }
    /**
     * Records a tool execution success, resetting failure counters.
     */
    recordSuccess(toolName) {
        this.toolFailures.delete(toolName);
        this.toolTripTimes.delete(toolName);
    }
    /**
     * Returns circuit status metrics for a tool.
     */
    getStatus(toolName) {
        const failures = this.toolFailures.get(toolName) ?? 0;
        const tripTime = this.toolTripTimes.get(toolName);
        let state = "closed";
        if (tripTime) {
            state = Date.now() - tripTime > this.cooldownMs ? "half_open" : "open";
        }
        return {
            toolName,
            state,
            consecutiveFailures: failures,
            lastTripTime: tripTime,
        };
    }
}
import { BroccoliTokenEstimator } from "./broccolidb-token-estimator.js";
/**
 * Token Bucket Rate Governor managing execution token allocation and backpressure.
 */
export class TokenBucketRateGovernor {
    capacity;
    fillRatePerSec;
    tokens;
    lastRefill;
    tokenEstimator = new BroccoliTokenEstimator();
    constructor(capacity = 100, fillRatePerSec = 20) {
        this.capacity = capacity;
        this.fillRatePerSec = fillRatePerSec;
        this.tokens = capacity;
        this.lastRefill = Date.now();
    }
    refill() {
        const now = Date.now();
        const elapsedSec = (now - this.lastRefill) / 1000;
        this.tokens = Math.min(this.capacity, this.tokens + elapsedSec * this.fillRatePerSec);
        this.lastRefill = now;
    }
    /**
     * Consumes tokens if available, returning true if allowed.
     */
    consume(cost = 1) {
        this.refill();
        if (this.tokens >= cost) {
            this.tokens -= cost;
            return true;
        }
        return false;
    }
    /**
     * Returns current token count.
     */
    getAvailableTokens() {
        this.refill();
        return Math.floor(this.tokens);
    }
}
