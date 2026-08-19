/**
 * [LAYER: SESSIONS EXTENSION]
 * Pass 107: Lock Authority & Broccoli Fencing Substrate
 *
 * Provides a fine-grained, split-brain-resilient file resource locking authority
 * with fencing tokens, claim registry checks, and stale lease recovery.
 */
import { BroccoliFencingMutexEngine } from "./broccolidb-fencing-mutex.js";
export type LockFailureReason = "collision" | "split_brain" | "stale_owner" | "duplicate_claim" | "owner_mismatch" | "fencing_mismatch" | "missing_fencing_token" | "not_held";
export interface LockClaim {
    resourcePath: string;
    ownerId: string;
    claimId: string;
    fencingToken: string;
    leaseEpoch: number;
    acquiredAt: number;
    ttlMs: number;
}
export type LockAcquireResult = {
    ok: true;
    claim: LockClaim;
} | {
    ok: false;
    reason: LockFailureReason;
    error: string;
};
export type LockReleaseResult = {
    ok: true;
} | {
    ok: false;
    reason: LockFailureReason;
    error: string;
};
export interface StaleRecoveryReport {
    recovered: string[];
    errors: string[];
}
/**
 * Validates fencing token invariants to prevent split-brain states across concurrent agent runs.
 */
export declare class BroccoliFencingSubstrate {
    private static tokenCounter;
    static generateFencingToken(ownerId: string): string;
    static parseEpoch(fencingToken: string): number;
    static verifyTokenInvariants(activeToken: string, candidateToken: string): boolean;
}
/**
 * Core Lock Authority Engine maintaining active file claims and eviction rules.
 */
export declare class LockAuthorityEngine {
    private readonly claims;
    private readonly defaultTtlMs;
    readonly mutexEngine: BroccoliFencingMutexEngine;
    constructor(defaultTtlMs?: number);
    /**
     * Attempts to acquire an exclusive lock on a file resource path.
     */
    acquireLock(resourcePath: string, ownerId: string, ttlMs?: number): LockAcquireResult;
    /**
     * Releases a held lock given proper ownerId or claimId.
     */
    releaseLock(resourcePath: string, ownerId: string, fencingToken?: string): LockReleaseResult;
    /**
     * Verifies if a resource is currently locked and valid.
     */
    isLocked(resourcePath: string): boolean;
    /**
     * Evicts any stale lock claims past their TTL window.
     */
    recoverStaleLocks(): StaleRecoveryReport;
    /**
     * Returns current active claim count.
     */
    getActiveClaimCount(): number;
}
