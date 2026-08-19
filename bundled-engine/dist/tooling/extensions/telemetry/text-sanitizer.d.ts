/**
 * TerminalTextSanitizer.
 * Absorbed from packages/utils/src/sanitize-text.ts (Pass 49 / ADR-012).
 * Pass 192: Integrated BroccoliCommandOutputBuffer for bounded stream output chunking and safe head/tail
 * summary truncation within a unified terminal text processing pipeline (ADR-081).
 *
 * Strips ANSI escape sequences, terminal control characters, and hidden unicode overrides from text.
 * Provides a combined sanitize+buffer pipeline via sanitizeAndBuffer().
 */
import { BroccoliCommandOutputBuffer } from "./broccolidb-output-buffer.js";
import { BroccoliCommandDiagnostics } from "../permissions/broccolidb-command-diagnostics.js";
export declare class TerminalTextSanitizer {
    /** Embedded bounded stream output buffer. */
    readonly outputBuffer: BroccoliCommandOutputBuffer;
    /** Embedded command failure diagnostics. */
    readonly commandDiagnostics: BroccoliCommandDiagnostics;
    stripAnsi(input: string): string;
    sanitize(input: string): string;
    /**
     * Sanitizes a terminal chunk then appends it to the bounded output buffer.
     * Use getFormattedSummary() to retrieve a head/tail-truncated view when output exceeds limits.
     */
    sanitizeAndBuffer(chunk: string): void;
    /**
     * Returns sanitized, optionally bounded/truncated buffer content.
     */
    getFormattedSummary(maxLines?: number, maxBytes?: number): string;
    /**
     * Resets the output buffer (e.g. between command executions).
     */
    clearBuffer(): void;
}
