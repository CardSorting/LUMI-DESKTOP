/**
 * terminal-diagnostics-engine.ts
 *
 * Pattern matching, exit code analysis, and actionable terminal diagnostic hint synthesis
 * (Phase 110 / ADR-086 / Target #43).
 */
import type { TerminalExecutionDiagnostics } from "../../../core/contracts/heredoc-terminal.contracts.js";
export declare class TerminalDiagnosticsEngine {
    /**
     * Diagnose terminal execution output and exit code to produce actionable hints.
     */
    diagnose(exitCode: number, stdout: string, stderr: string, executionTimeMs?: number): TerminalExecutionDiagnostics;
    /**
     * Formats terminal diagnostics into a concise human-readable string.
     */
    formatTerminalDiagnostics(diagnostics: TerminalExecutionDiagnostics): string;
}
