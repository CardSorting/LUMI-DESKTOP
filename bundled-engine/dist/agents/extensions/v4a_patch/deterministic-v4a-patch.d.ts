/**
 * deterministic-v4a-patch.ts
 *
 * Pure TypeScript V4A Multi-File Patch Parser, Atomic Multi-Hunk Applicator & Working Tree Diff Synthesizer
 * (Phase 119 / ADR-095 / Target #52).
 */
import type { V4aApplyResult, V4aHunk, V4aPatchOperation, V4aPatchParseResult, WorkingDiffMode, WorkingDiffResult } from "../../../core/contracts/v4a-patch.contracts.js";
export declare class DeterministicV4aPatch {
    /**
     * Parse a multi-file V4A format patch string.
     */
    parseV4aPatch(patchContent: string): V4aPatchParseResult;
    /**
     * Applies a single V4A hunk onto file text with exact and fuzzy matching.
     */
    applyV4aHunk(fileContent: string, hunk: V4aHunk): {
        success: boolean;
        result?: string;
        error?: string;
    };
    /**
     * Atomically applies V4A operations across multiple files.
     */
    applyV4aOperations(operations: readonly V4aPatchOperation[], vfsReader: (filePath: string) => string | null, vfsWriter: (filePath: string, content: string | null) => void): V4aApplyResult;
    /**
     * Collects git working tree diffs (working, staged, all) with synthesized untracked files.
     */
    collectWorkingDiff(cwd: string, mode?: WorkingDiffMode, paths?: readonly string[]): Promise<WorkingDiffResult>;
}
