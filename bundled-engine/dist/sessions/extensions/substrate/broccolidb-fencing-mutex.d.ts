/**
 * [LAYER: SESSIONS EXTENSION]
 * Pass 134: Zero-Dependency Broccoli Fencing Mutex Engine
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/agent-context/MutexService.ts).
 * Manages fault-tolerant distributed locking using Sovereign Fencing Tokens, automatic lock annexation
 * for stale processes, and heartbeat timers. Zero external npm dependencies.
 */
export interface FencingLockRecord {
    resourceId: string;
    ownerId: string;
    fencingToken: number;
    acquiredAt: number;
    ttlMs: number;
}
export declare class BroccoliFencingMutexEngine {
    private readonly locks;
    private readonly heartbeats;
    private globalFencingCounter;
    /**
     * Acquires a lock on a shared resource with a Sovereign Fencing Token.
     */
    acquireLock(resourceId: string, ownerId: string, ttlMs?: number): FencingLockRecord | null;
    /**
     * Releases a resource lock.
     */
    releaseLock(resourceId: string, ownerId: string): boolean;
    /**
     * Validates if a fencing token is current for a resource.
     */
    isTokenValid(resourceId: string, fencingToken: number): boolean;
    /**
     * Shuts down all active heartbeat timers.
     */
    shutdown(): void;
}
