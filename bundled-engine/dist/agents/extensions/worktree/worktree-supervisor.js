/**
 * worktree-supervisor.ts
 *
 * Master supervisor coordinating subagent git worktree provisioning, branch isolation,
 * status inspection, auto-pruning, and in-memory substrate tracking (Phase 123 / ADR-099 / Target #56).
 */
export class WorktreeSupervisor {
    substrate;
    engine;
    constructor(substrate, engine) {
        this.substrate = substrate;
        this.engine = engine;
    }
    configure(config) {
        this.substrate.setConfig(config);
    }
    getConfig() {
        return this.substrate.getConfig();
    }
    createWorktree(repoRoot, subagentId, baseCommit = "HEAD") {
        const config = this.substrate.getConfig();
        const resolvedRoot = this.engine.resolveRepoRoot(repoRoot) ?? repoRoot;
        // Ensure .gitignore has worktree dir
        this.engine.ensureGitignore(resolvedRoot, config.worktreeDir);
        const descriptor = this.engine.createWorktreeDescriptor(resolvedRoot, subagentId, config, baseCommit);
        this.substrate.registerWorktree(descriptor);
        return descriptor;
    }
    inspectWorktree(idOrPath, stagedFiles = [], unstagedFiles = [], commitCount = 0) {
        let existing = this.substrate.getWorktree(idOrPath);
        if (!existing) {
            existing = this.substrate.getWorktreeByPath(idOrPath);
        }
        if (!existing) {
            throw new Error(`Worktree not found for '${idOrPath}'`);
        }
        const evaluated = this.engine.evaluateStatus(existing, stagedFiles, unstagedFiles, commitCount);
        const updated = this.substrate.updateWorktree(existing.id, {
            isDirty: evaluated.isDirty,
            commitCount: evaluated.commitCount,
            modifiedFiles: evaluated.modifiedFiles,
            status: evaluated.status,
        });
        return updated;
    }
    cleanupWorktree(idOrPath, force = false) {
        let existing = this.substrate.getWorktree(idOrPath);
        if (!existing) {
            existing = this.substrate.getWorktreeByPath(idOrPath);
        }
        if (!existing) {
            return { success: false, pruned: false, reason: `Worktree not found: '${idOrPath}'` };
        }
        const config = this.substrate.getConfig();
        const pruneCheck = this.engine.shouldAutoPrune(existing, config.autoPruneClean);
        if (pruneCheck.canPrune || force) {
            this.substrate.recordPrune(existing.id);
            return {
                success: true,
                pruned: true,
                reason: force ? "Forced cleanup requested" : pruneCheck.reason,
            };
        }
        return {
            success: false,
            pruned: false,
            reason: pruneCheck.reason,
        };
    }
    mergeBranch(idOrPath, targetBranch = "main", conflictFiles = []) {
        let existing = this.substrate.getWorktree(idOrPath);
        if (!existing) {
            existing = this.substrate.getWorktreeByPath(idOrPath);
        }
        if (!existing) {
            return { success: false, conflictFiles: [`Worktree not found for '${idOrPath}'`] };
        }
        const mergeResult = this.engine.verifyMergeability(existing.branch, targetBranch, conflictFiles.length > 0, conflictFiles);
        if (mergeResult.success) {
            this.substrate.recordMerge(existing.id);
        }
        return mergeResult;
    }
    getActiveWorktrees() {
        return this.substrate.getActiveWorktrees();
    }
    getAllWorktrees() {
        return this.substrate.getAllWorktrees();
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    clear() {
        this.substrate.clear();
    }
}
