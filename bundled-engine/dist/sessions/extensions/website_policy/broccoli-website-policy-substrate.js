/**
 * broccoli-website-policy-substrate.ts
 *
 * In-memory Broccolidb repository storing active website policy rules,
 * access decision audit logs, and aggregate metrics (Phase 120 / ADR-096 / Target #53).
 */
export class BroccoliWebsitePolicySubstrate {
    rules = new Map();
    history = [];
    totalChecks = 0;
    allowedCount = 0;
    blockedCount = 0;
    setRule(rule) {
        this.rules.set(rule.pattern.toLowerCase(), rule);
    }
    removeRule(pattern) {
        return this.rules.delete(pattern.toLowerCase());
    }
    getRules() {
        return Array.from(this.rules.values());
    }
    recordCheck(result) {
        this.totalChecks++;
        if (result.allowed) {
            this.allowedCount++;
        }
        else {
            this.blockedCount++;
            this.history.push(result);
            if (this.history.length > 500) {
                this.history.shift();
            }
        }
    }
    getHistory() {
        return this.history;
    }
    getMetrics() {
        return {
            totalChecks: this.totalChecks,
            allowedCount: this.allowedCount,
            blockedCount: this.blockedCount,
            activeRulesCount: this.rules.size,
        };
    }
    // Snapshot & Rollback
    createSnapshot(snapshotId) {
        return {
            snapshotId,
            timestamp: Date.now(),
            rules: Array.from(this.rules.values()),
            history: [...this.history],
            metrics: this.getMetrics(),
        };
    }
    restoreSnapshot(snapshot) {
        this.rules.clear();
        for (const r of snapshot.rules) {
            this.rules.set(r.pattern.toLowerCase(), r);
        }
        this.history.length = 0;
        this.history.push(...snapshot.history);
        this.totalChecks = snapshot.metrics.totalChecks;
        this.allowedCount = snapshot.metrics.allowedCount;
        this.blockedCount = snapshot.metrics.blockedCount;
    }
    clear() {
        this.rules.clear();
        this.history.length = 0;
        this.totalChecks = 0;
        this.allowedCount = 0;
        this.blockedCount = 0;
    }
}
