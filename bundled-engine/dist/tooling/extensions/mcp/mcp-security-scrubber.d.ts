/**
 * mcp-security-scrubber.ts
 *
 * Deterministic environment secret scrubber, credential redactor, and path sanitizer
 * for MCP child processes and transport payloads.
 */
export declare class McpSecurityScrubber {
    private static readonly SENSITIVE_ENV_KEYS;
    private static readonly CREDENTIAL_PATTERNS;
    /**
     * Cleans parent environment before passing to child MCP subprocess.
     */
    scrubEnvironment(parentEnv: Record<string, string | undefined>, customEnv?: Record<string, string>, allowedPassthroughKeys?: Set<string>): Record<string, string>;
    /**
     * Redacts sensitive bearer tokens, API keys, and passwords from strings.
     */
    redactSensitiveText(text: string): string;
    /**
     * Sanitizes relative paths to ensure they stay within allowed base workspace directory.
     */
    sanitizePath(rawPath: string, baseDir: string): string;
}
