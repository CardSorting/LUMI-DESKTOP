import type { TokenBucketState } from "../../../core/contracts/credential.contracts.js";
/**
 * Mathematical Continuous Token-Bucket Rate Governor.
 *
 * Implements fractional time-based token and request refill without discrete background polling.
 */
export declare class TokenBucketRateGovernor {
    createDefaultBucket(maxTokens?: number, refillRatePerMinute?: number, maxRequests?: number): TokenBucketState;
    refillBucket(bucket: TokenBucketState, nowMs?: number): TokenBucketState;
    canConsume(bucket: TokenBucketState, requiredTokens?: number, requiredRequests?: number, nowMs?: number): boolean;
    consume(bucket: TokenBucketState, tokensToConsume: number, requestsToConsume?: number, nowMs?: number): {
        bucket: TokenBucketState;
        consumed: boolean;
    };
}
