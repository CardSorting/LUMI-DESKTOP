/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 190: Zero-Dependency Broccoli Command Diagnostics
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/src/integrations/terminal/commandDiagnostics.ts.
 * Analyzes command execution failures (analyzeCommandFailure), detecting port collisions (EADDRINUSE),
 * Git lock contention (.git/index.lock), missing commands (127/9009), missing modules, and permission errors,
 * providing actionable non-destructive recovery guidance. Zero external npm dependencies.
 */
export interface CommandDiagnosticResult {
    suggestion?: string;
}
export declare class BroccoliCommandDiagnostics {
    /**
     * Analyzes a command execution failure and generates non-destructive remediation advice.
     */
    analyzeCommandFailure(command: string, exitCode: number, output: string): CommandDiagnosticResult;
}
