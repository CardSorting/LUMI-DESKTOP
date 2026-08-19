/**
 * [LAYER: SESSIONS EXTENSION]
 * Pass 134: Zero-Dependency Broccoli Fencing Mutex Engine
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/agent-context/MutexService.ts).
 * Manages fault-tolerant distributed locking using Sovereign Fencing Tokens, automatic lock annexation
 * for stale processes, and heartbeat timers. Zero external npm dependencies.
 */
export class BroccoliFencingMutexEngine {
    locks = new Map();
    heartbeats = new Map();
    globalFencingCounter = Date.now();
    /**
     * Acquires a lock on a shared resource with a Sovereign Fencing Token.
     */
    acquireLock(resourceId, ownerId, ttlMs = 30_000) {
        const existing = this.locks.get(resourceId);
        const now = Date.now();
        if (existing) {
            if (now - existing.acquiredAt < existing.ttlMs && existing.ownerId !== ownerId) {
                return null; // Lock held and valid
            }
            // Stale or owned lock -> annex lock
            this.releaseLock(resourceId, existing.ownerId);
        }
        this.globalFencingCounter += 1;
        const record = {
            resourceId,
            ownerId,
            fencingToken: this.globalFencingCounter,
            acquiredAt: now,
            ttlMs,
        };
        this.locks.get(resourceId);
        this.locks.set(resourceId, record);
        const timer = setInterval(() => {
            const lock = this.locks.get(resourceId);
            if (lock && lock.ownerId === ownerId) {
                lock.acquiredAt = Date.now();
            }
            else {
                clearInterval(timer);
                this.heartbeats.delete(resourceId);
            }
        }, Math.max(1000, Math.floor(ttlMs / 3)));
        this.heartbeats.set(resourceId, timer);
        return record;
    }
    /**
     * Releases a resource lock.
     */
    releaseLock(resourceId, ownerId) {
        const existing = this.locks.get(resourceId);
        if (!existing || existing.ownerId !== ownerId) {
            return false;
        }
        const timer = this.heartbeats.get(resourceId);
        if (timer) {
            clearInterval(timer);
            this.heartbeats.delete(resourceId);
        }
        this.locks.delete(resourceId);
        return true;
    }
    /**
     * Validates if a fencing token is current for a resource.
     */
    isTokenValid(resourceId, fencingToken) {
        const existing = this.locks.get(resourceId);
        return existing !== undefined && existing.fencingToken === fencingToken;
    }
    /**
     * Shuts down all active heartbeat timers.
     */
    shutdown() {
        for (const timer of this.heartbeats.values()) {
            clearInterval(timer);
        }
        this.heartbeats.clear();
        this.locks.clear();
    }
}
