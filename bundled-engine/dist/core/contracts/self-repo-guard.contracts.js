/**
 * self-repo-guard.contracts.ts
 *
 * Core contracts, interfaces, and invariants for Deterministic Self-Repository Mutation Guard,
 * Shell Worktree Context Tracker & Module-Skew Firewall Subsystem (Phase 138 / ADR-114 / Target #78).
 */
export const WORKTREE_MUTATING_GIT_COMMANDS = new Set([
    "checkout",
    "switch",
    "rebase",
    "merge",
    "pull",
    "restore",
    "clean",
    "cherry-pick",
    "revert",
    "bisect",
]);
export const WORKTREE_TARGET_ACTIONS = new Set([
    "move",
    "remove",
]);
export const STASH_SAFE_ACTIONS = new Set([
    "list",
    "show",
    "create",
    "store",
    "drop",
    "clear",
]);
export const RESET_WORKTREE_MODES = new Set([
    "--hard",
    "--merge",
    "--keep",
]);
export const SAFE_GIT_BUILTINS = new Set([
    "status",
    "diff",
    "log",
    "show",
    "branch",
    "tag",
    "blame",
    "rev-parse",
    "rev-list",
    "ls-files",
    "grep",
    "fetch",
    "commit",
    "add",
]);
export const DEFAULT_SELF_REPO_GUARD_CONFIG = {
    enabled: true,
    enforceStrictRootProtection: true,
    allowWorktreeSandboxes: true,
};
