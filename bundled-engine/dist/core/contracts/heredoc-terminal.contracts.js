/**
 * heredoc-terminal.contracts.ts
 *
 * Core contracts, enums, interfaces, and regex patterns for Conservative Shell Heredoc
 * Sanitization, Subshell Trap Interception, Multi-Line Terminal Execution, and Actionable
 * Terminal Diagnostics (Phase 110 / ADR-086 / Target #86).
 */
/**
 * Allowlisted inert heredoc consumers.
 * Commands whose (quoted, inert) heredoc bodies are safe to mask because the body
 * is program text/data for that interpreter, not shell syntax executed by the command line.
 */
export const INERT_HEREDOC_CONSUMER_PATTERN = /^\s*(?:[A-Z_][A-Z0-9_]*=\S+\s+)*(?:env\s+)?(?:[A-Za-z0-9_./-]+\/)?(?:python(?:3(?:\.\d+)*)?|node|osascript|cat)(?=\s|$)/i;
/**
 * Known dangerous shell commands and fork-bomb patterns that must be blocked or heavily flagged.
 */
export const DANGEROUS_SHELL_PATTERNS = [
    /:\(\)\s*\{\s*:\s*\|\s*:\s*&\s*\}\s*;\s*:/, // Fork bomb
    />\s*\/dev\/sda/i, // Disk overwrite
    /mkfs\.\w+\s+\/dev/i, // Filesystem overwrite
    /dd\s+if=\/dev\/zero\s+of=\/dev/i, // Direct drive wipe
    /\brm\s+-(?:rf?|fr?)\s+(?:\/\s*|\/\*|\.\/|~)\s*$/, // Root rm -rf
    /\bchmod\s+-R\s+777\s+\/\s*$/, // Root chmod 777
];
export const DEFAULT_HEREDOC_TERMINAL_CONFIG = {
    maxLogHistory: 500,
    maxDiagnosticsHistory: 200,
    maxMaskedLength: 100000,
    enableStrictForkBombGuard: true,
    allowQuotedHeredocsOnly: false,
};
