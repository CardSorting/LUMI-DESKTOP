/**
 * broccoli-spill-vault-substrate.ts
 *
 * In-memory Broccolidb repository storing persisted tool results,
 * session-isolated spill registries, and aggregate budget metrics (Phase 117 / ADR-093 / Target #50).
 */
export class BroccoliSpillVaultSubstrate {
    persistedStore = new Map();
    sessionIndex = new Map();
    totalBytesSpilled = 0;
    totalTurnBudgetEnforcements = 0;
    // Persisted Results Management
    registerPersistedResult(desc) {
        this.persistedStore.set(desc.resultId, desc);
        let sessionSet = this.sessionIndex.get(desc.sessionId);
        if (!sessionSet) {
            sessionSet = new Set();
            this.sessionIndex.set(desc.sessionId, sessionSet);
        }
        sessionSet.add(desc.resultId);
        this.totalBytesSpilled += desc.originalSize;
    }
    getPersistedResult(resultId) {
        return this.persistedStore.get(resultId);
    }
    hasPersistedResult(resultId) {
        return this.persistedStore.has(resultId);
    }
    listSessionResults(sessionId) {
        const ids = this.sessionIndex.get(sessionId);
        if (!ids)
            return [];
        const results = [];
        for (const id of ids) {
            const item = this.persistedStore.get(id);
            if (item)
                results.push(item);
        }
        return results;
    }
    listAllResults() {
        return Array.from(this.persistedStore.values());
    }
    recordBudgetEnforcement() {
        this.totalTurnBudgetEnforcements++;
    }
    getMetrics() {
        return {
            totalPersistedResults: this.persistedStore.size,
            totalBytesSpilled: this.totalBytesSpilled,
            totalTurnBudgetEnforcements: this.totalTurnBudgetEnforcements,
            activeSessionCount: this.sessionIndex.size,
        };
    }
    // Snapshot & Rollback
    createSnapshot(snapshotId) {
        return {
            snapshotId,
            timestamp: Date.now(),
            persistedResults: Array.from(this.persistedStore.values()),
            metrics: this.getMetrics(),
        };
    }
    restoreSnapshot(snapshot) {
        this.persistedStore.clear();
        this.sessionIndex.clear();
        this.totalBytesSpilled = snapshot.metrics.totalBytesSpilled;
        this.totalTurnBudgetEnforcements = snapshot.metrics.totalTurnBudgetEnforcements;
        for (const desc of snapshot.persistedResults) {
            this.persistedStore.set(desc.resultId, desc);
            let sessionSet = this.sessionIndex.get(desc.sessionId);
            if (!sessionSet) {
                sessionSet = new Set();
                this.sessionIndex.set(desc.sessionId, sessionSet);
            }
            sessionSet.add(desc.resultId);
        }
    }
    clear() {
        this.persistedStore.clear();
        this.sessionIndex.clear();
        this.totalBytesSpilled = 0;
        this.totalTurnBudgetEnforcements = 0;
    }
}
