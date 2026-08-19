/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 187: Zero-Dependency Broccoli Command Sanitizer
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/src/integrations/terminal/commandSanitizer.ts.
 * Provides shell command boundary splitting (splitCommand), interactive editor/REPL blocking (validateCommand),
 * shell environment assignment parsing, and execution safety scoring. Zero external npm dependencies.
 */
export interface CommandValidationResult {
    valid: boolean;
    error?: string;
    isInteractiveBlocked?: boolean;
}
export declare class BroccoliCommandSanitizer {
    /**
     * Splits a shell command string into individual sub-commands along boundaries (;, &&, ||, \n).
     */
    splitCommand(command: string): string[];
    /**
     * Validates if a command string can be safely executed in non-interactive background terminals.
     */
    validateCommand(command: string): CommandValidationResult;
}
