/**
 * process-security-sandbox.ts
 *
 * Security sandbox and permission governor for background child processes.
 * Enforces command safety policies, blocks destructive shell scripts,
 * and strips credential tokens from subprocess environments.
 */
export interface CommandSafetyVerdict {
    readonly safe: boolean;
    readonly reason?: string;
}
export declare class ProcessSecuritySandbox {
    /**
     * Evaluates command line string for destructive patterns.
     */
    evaluateCommand(command: string, args?: string[]): CommandSafetyVerdict;
    /**
     * Produces a sanitized copy of the parent/child environment variables.
     */
    sanitizeEnvironment(env?: Record<string, string | undefined>, customEnv?: Record<string, string>): Record<string, string>;
    /**
     * Sanitizes error message strings to prevent token leakage in stack traces.
     */
    redactError(text: string): string;
}
