/**
 * deterministic-git-worktree.ts
 *
 * Pure TypeScript Git Worktree Manager, Branch Sandboxing & Subagent Workspace Governance
 * (Phase 123 / ADR-099 / Target #56).
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
export class DeterministicGitWorktree {
    /**
     * Resolves the git repository root for the given directory path.
     */
    resolveRepoRoot(path) {
        if (!path)
            return null;
        try {
            let current = resolve(path);
            while (current !== "/" && current.length > 1) {
                if (existsSync(join(current, ".git"))) {
                    return current;
                }
                const parent = resolve(current, "..");
                if (parent === current)
                    break;
                current = parent;
            }
        }
        catch {
            // Fallback
        }
        return null;
    }
    /**
     * Ensures that the worktrees folder (default: .worktrees/) is recorded in .gitignore.
     */
    ensureGitignore(repoRoot, worktreeDirName = ".worktrees") {
        if (!repoRoot)
            return false;
        const gitignorePath = join(repoRoot, ".gitignore");
        try {
            let content = "";
            if (existsSync(gitignorePath)) {
                content = readFileSync(gitignorePath, "utf-8");
            }
            const pattern = `${worktreeDirName}/`;
            if (!content.includes(pattern) && !content.includes(worktreeDirName)) {
                const appended = content.endsWith("\n") || content.length === 0
                    ? `${content}${pattern}\n`
                    : `${content}\n${pattern}\n`;
                writeFileSync(gitignorePath, appended, "utf-8");
                return true;
            }
            return false;
        }
        catch {
            return false;
        }
    }
    /**
     * Constructs an isolated WorktreeDescriptor for the given subagent.
     */
    createWorktreeDescriptor(repoRoot, subagentId, config, baseCommit = "HEAD") {
        const cleanSubagentId = subagentId.replace(/[^a-zA-Z0-9_-]/g, "_");
        const id = `wt-${cleanSubagentId}`;
        const branch = `${config.branchPrefix}/${cleanSubagentId}`;
        const path = join(repoRoot, config.worktreeDir, `subagent-${cleanSubagentId}`);
        return {
            id,
            subagentId,
            branch,
            path,
            repoRoot,
            baseCommit,
            commitCount: 0,
            isDirty: false,
            modifiedFiles: [],
            status: "active",
            createdAt: Date.now(),
        };
    }
    /**
     * Evaluates worktree dirty state, committed count, and modified files.
     */
    evaluateStatus(worktree, stagedFiles = [], unstagedFiles = [], commitCount = 0) {
        const allModified = Array.from(new Set([...stagedFiles, ...unstagedFiles]));
        const isDirty = allModified.length > 0;
        let status = "clean";
        if (commitCount > 0) {
            status = "committed";
        }
        else if (isDirty) {
            status = "dirty";
        }
        return {
            isDirty,
            commitCount,
            modifiedFiles: allModified,
            status,
        };
    }
    /**
     * Determines if a worktree is safe to prune automatically.
     */
    shouldAutoPrune(worktree, autoPruneClean = true) {
        if (worktree.status === "pruned") {
            return { canPrune: false, reason: "Worktree already pruned" };
        }
        if (worktree.status === "merged") {
            return { canPrune: true, reason: "Branch successfully merged into target" };
        }
        if (worktree.commitCount === 0 && !worktree.isDirty) {
            if (autoPruneClean) {
                return { canPrune: true, reason: "Pristine worktree with 0 commits and clean tree" };
            }
            return { canPrune: false, reason: "Auto-pruning disabled by configuration" };
        }
        return {
            canPrune: false,
            reason: `Worktree contains active modifications (${worktree.commitCount} commits, dirty: ${worktree.isDirty})`,
        };
    }
    /**
     * Simulates/executes deterministic branch merge verification.
     */
    verifyMergeability(branch, targetBranch = "main", hasConflicts = false, conflictingFiles = []) {
        if (hasConflicts && conflictingFiles.length > 0) {
            return {
                success: false,
                conflictFiles: conflictingFiles,
            };
        }
        return {
            success: true,
            mergeCommit: `merge-${branch.replace(/\//g, "-")}-into-${targetBranch}`,
        };
    }
}
