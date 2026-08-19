import type { BackoffPolicySpec, IJitteredBackoffGovernor } from "../../../core/contracts/fault.contracts.js";
/**
 * Deterministic Jittered Backoff Governor.
 *
 * Implements exponential backoff with full, equal, and decorrelated jitter modes
 * using a deterministic seedable PRNG to prevent thundering-herd spikes while
 * guaranteeing repeatable test execution and turn replay.
 */
export declare class JitteredBackoffGovernor implements IJitteredBackoffGovernor {
    private static readonly DEFAULT_POLICY;
    private seed;
    constructor(initialSeed?: number);
    /**
     * Deterministic Mulberry32 PRNG returning [0, 1).
     */
    private nextRandom;
    /**
     * Parse a Retry-After header value into milliseconds.
     */
    parseRetryAfterMs(headerValue?: string | number): number | undefined;
    calculateBackoffMs(attempt: number, policySpec?: Partial<BackoffPolicySpec>, retryAfterHeader?: string | number): number;
}
