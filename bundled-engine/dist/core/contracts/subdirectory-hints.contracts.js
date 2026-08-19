/**
 * subdirectory-hints.contracts.ts
 *
 * Core contracts, interfaces, and invariants for Progressive Subdirectory Context
 * Discovery & Dynamic Instruction Hints (Phase 129 / ADR-105 / Target #84).
 */
export const DEFAULT_SUBDIRECTORY_HINTS_CONFIG = {
    workingDir: process.cwd(),
    maxHintChars: 8000,
    maxAncestorWalk: 5,
    hintFilenames: [
        "AGENTS.md",
        "agents.md",
        "CLAUDE.md",
        "claude.md",
        ".cursorrules",
        ".windsurfrules",
    ],
    excludedDirNames: [
        "node_modules",
        "venv",
        ".venv",
        "__pycache__",
        ".git",
        ".hg",
        ".svn",
        ".Trash",
        ".cache",
        ".tox",
        ".mypy_cache",
        ".pytest_cache",
        "site-packages",
        "dist-packages",
        "backups",
        "backup",
        ".backups",
        "vendor",
        "third_party",
        "dist",
        "build",
    ],
};
