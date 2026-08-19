/**
 * deterministic-terminal-cleaner-engine.ts
 *
 * Pure TypeScript deterministic engine for ECMA-48 ANSI sequence stripping,
 * display control byte filtering, carriage return normalization, and binary asset classification
 * (Phase 136 / ADR-112 / Target #69).
 */
import type { BinaryAssetClassification, TerminalCleanerConfig } from "../../../core/contracts/terminal-cleaner.contracts.js";
export declare class DeterministicTerminalCleanerEngine {
    /**
     * Fast-path aware removal of ANSI/ECMA-48 escape sequences.
     */
    stripAnsi(text: string): {
        cleaned: string;
        wasModified: boolean;
        fastPath: boolean;
    };
    /**
     * Sanitizes untrusted text before echoing to terminal or storing in session history.
     * Strips ANSI escapes, normalizes carriage returns, and strips dangerous C0 controls.
     */
    sanitizeDisplayText(text: string): {
        cleaned: string;
        wasModified: boolean;
        fastPath: boolean;
    };
    /**
     * Classifies a file path based on its extension. Pure string check, zero I/O.
     */
    classifyPath(filePath: string): BinaryAssetClassification;
    /**
     * Evaluates whether a file path can safely be written as plain text.
     */
    canWriteAsText(filePath: string, config: TerminalCleanerConfig): {
        allowed: boolean;
        reason?: string;
    };
    cleanWithMetrics(text: string, mode?: "strip_all" | "sanitize_display" | "preserve_safe"): {
        cleanedText: string;
        originalLength: number;
        cleanedLength: number;
        ansiCodesCount: number;
        controlCharsCount: number;
        carriageReturnsNormalized: number;
        reductionRatio: number;
        durationMs: number;
    };
    formatCleanResult(result: {
        originalLength: number;
        cleanedLength: number;
        ansiCodesCount: number;
        durationMs: number;
    }): string;
    formatAssetClassification(filePath: string, classification: BinaryAssetClassification): string;
}
