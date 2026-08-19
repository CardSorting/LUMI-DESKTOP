/**
 * deterministic-patch-engine.ts
 *
 * High-performance, zero-GC deterministic patch parser and diff application engine.
 * Supports Unified Diff format, V4A patch format, contiguous block matching,
 * and whitespace-tolerant fuzzy hunk resolution.
 */
import type { PatchHunk, PatchOperation, PatchApplyResult } from "../../../core/contracts/patch-mutation.contracts.js";
export declare class DeterministicPatchEngine {
    /**
     * Parses standard Unified Diff text into structured PatchOperations.
     */
    parseUnifiedDiff(diffText: string): PatchOperation[];
    /**
     * Parses V4A patch format (used by Codex/Cline/Hermes).
     */
    parseV4APatch(patchText: string): PatchOperation[];
    /**
     * Applies structured hunks to an existing text file with exact and fuzzy fallback matching.
     */
    applyHunks(originalText: string, hunks: readonly PatchHunk[]): {
        success: boolean;
        newContent?: string;
        error?: string;
    };
    /**
     * Performs contiguous substring replacement with whitespace normalization and line bounds checking.
     */
    replaceContiguous(originalText: string, targetContent: string, replacementContent: string, options?: {
        startLine?: number;
        endLine?: number;
        allowMultiple?: boolean;
    }): {
        success: boolean;
        newContent?: string;
        error?: string;
        replacementsMade?: number;
    };
    private findHunkMatch;
    private linesMatch;
    private linesMatchFuzzy;
    private findFuzzyMatch;
    formatMutationEntry(entry: {
        path: string;
        status: string;
        stagedContent: string | null;
    }): string;
    formatPatchApplyResult(result: PatchApplyResult): string;
    formatHunk(hunk: PatchHunk): string;
}
