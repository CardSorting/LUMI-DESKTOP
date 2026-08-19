/**
 * skill-linter.contracts.ts
 *
 * Core contracts, interfaces, and invariants for Deterministic Skill Tree Linter,
 * Frontmatter Conventions Verifier & Anti-Scaffolding Guard Subsystem (Phase 135 / ADR-111 / Target #75).
 */
export const DEFAULT_SKILL_LINTER_CONFIG = {
    enabled: true,
    blockOnError: true,
    checkShellUtilities: true,
    checkMarketingWords: true,
    checkForbiddenFiles: true,
    checkPlatformGates: true,
};
export const SHELL_UTIL_TO_TOOL_MAP = {
    grep: "search_files",
    rg: "search_files",
    cat: "read_file",
    head: "read_file",
    tail: "read_file",
    sed: "patch",
    awk: "patch",
    find: "search_files (target='files')",
    ls: "search_files (target='files')",
};
export const MARKETING_BUZZWORDS = [
    "powerful",
    "comprehensive",
    "seamless",
    "advanced",
    "cutting-edge",
    "state-of-the-art",
    "revolutionary",
    "robust",
];
export const FORBIDDEN_SCAFFOLDING_FILES = [
    "README.md",
    "CHANGELOG.md",
    "install.sh",
    ".env",
    ".env.example",
    ".gitignore",
];
