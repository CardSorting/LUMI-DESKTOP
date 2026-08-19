/**
 * worktree.contracts.ts
 *
 * Core contracts, interfaces, and invariants for
 * Git Worktree Isolation, Multi-Agent Branch Sandboxing & Workspace Governance
 * (Phase 123 / ADR-099 / Target #56).
 */
export const DEFAULT_WORKTREE_CONFIG = {
    enabled: true,
    worktreeDir: ".worktrees",
    branchPrefix: "lumi-subagent",
    autoPruneClean: true,
    timeoutMs: 30000,
};
