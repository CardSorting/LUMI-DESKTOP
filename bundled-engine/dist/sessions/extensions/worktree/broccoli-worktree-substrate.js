/**
 * broccoli-worktree-substrate.ts
 *
 * In-memory Broccolidb repository storing allocated git worktrees, branch metadata,
 * commit ledgers, and merge audit trails (Phase 123 / ADR-099 / Target #56).
 */
import { DEFAULT_WORKTREE_CONFIG } from "../../../core/contracts/worktree.contracts.js";
export class BroccoliWorktreeSubstrate {
    config = { ...DEFAULT_WORKTREE_CONFIG };
    worktrees = new Map();
    totalCreated = 0;
    totalPruned = 0;
    totalMerged = 0;
    setConfig(config) {
        this.config = { ...this.config, ...config };
    }
    getConfig() {
        return { ...this.config };
    }
    registerWorktree(worktree) {
        this.totalCreated++;
        this.worktrees.set(worktree.id, { ...worktree });
    }
    updateWorktree(id, updates) {
        const existing = this.worktrees.get(id);
        if (!existing)
            return undefined;
        const updated = {
            ...existing,
            ...updates,
            lastInspectedAt: Date.now(),
        };
        this.worktrees.set(id, updated);
        return updated;
    }
    getWorktree(id) {
        const found = this.worktrees.get(id);
        return found ? { ...found } : undefined;
    }
    getWorktreeBySubagent(subagentId) {
        for (const wt of this.worktrees.values()) {
            if (wt.subagentId === subagentId && wt.status !== "pruned") {
                return { ...wt };
            }
        }
        return undefined;
    }
    getWorktreeByPath(path) {
        for (const wt of this.worktrees.values()) {
            if (wt.path === path) {
                return { ...wt };
            }
        }
        return undefined;
    }
    recordPrune(id) {
        const existing = this.worktrees.get(id);
        if (!existing)
            return false;
        existing.status = "pruned";
        this.totalPruned++;
        return true;
    }
    recordMerge(id) {
        const existing = this.worktrees.get(id);
        if (!existing)
            return false;
        existing.status = "merged";
        this.totalMerged++;
        return true;
    }
    getAllWorktrees() {
        return Array.from(this.worktrees.values());
    }
    getActiveWorktrees() {
        return Array.from(this.worktrees.values()).filter((wt) => wt.status !== "pruned" && wt.status !== "merged");
    }
    getMetrics() {
        const activeCount = Array.from(this.worktrees.values()).filter((wt) => wt.status !== "pruned" && wt.status !== "merged").length;
        return {
            totalCreated: this.totalCreated,
            totalPruned: this.totalPruned,
            totalMerged: this.totalMerged,
            activeCount,
        };
    }
    // Snapshot & Rollback
    createSnapshot(snapshotId) {
        return {
            snapshotId,
            timestamp: Date.now(),
            worktrees: Array.from(this.worktrees.values()).map((wt) => ({ ...wt })),
            metrics: this.getMetrics(),
        };
    }
    restoreSnapshot(snapshot) {
        this.worktrees.clear();
        for (const wt of snapshot.worktrees) {
            this.worktrees.set(wt.id, { ...wt });
        }
        this.totalCreated = snapshot.metrics.totalCreated;
        this.totalPruned = snapshot.metrics.totalPruned;
        this.totalMerged = snapshot.metrics.totalMerged;
    }
    clear() {
        this.worktrees.clear();
        this.totalCreated = 0;
        this.totalPruned = 0;
        this.totalMerged = 0;
    }
}
