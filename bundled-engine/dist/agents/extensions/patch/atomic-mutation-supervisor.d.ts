/**
 * atomic-mutation-supervisor.ts
 *
 * Master File Mutation Supervisor.
 * Coordinates unified diff / V4A patch application, paginated reads with truncation guards,
 * contiguous & multi-chunk file replacements, and transactional rollback.
 */
import type { FilePaginatedReadResult, FilePaginationOptions, PatchApplyResult } from "../../../core/contracts/patch-mutation.contracts.js";
import { DeterministicPatchEngine } from "../../../tooling/extensions/patch/deterministic-patch-engine.js";
import { BroccoliPatchSubstrate } from "../../../sessions/extensions/patch/broccoli-patch-substrate.js";
export declare class AtomicMutationSupervisor {
    private readonly patchEngine;
    private readonly substrate;
    constructor(patchEngine?: DeterministicPatchEngine, substrate?: BroccoliPatchSubstrate);
    getPatchEngine(): DeterministicPatchEngine;
    getSubstrate(): BroccoliPatchSubstrate;
    /**
     * Applies a Unified Diff or V4A patch across multiple files.
     */
    applyPatch(patchText: string, options?: {
        format?: "unified" | "v4a" | "auto";
        dryRun?: boolean;
        cwd?: string;
    }): Promise<PatchApplyResult>;
    /**
     * Reads a file with line-range pagination and character truncation safety limits.
     */
    readPaginated(options: FilePaginationOptions, cwd?: string): FilePaginatedReadResult;
    /**
     * Atomic file write with directory auto-creation and substrate staging.
     */
    writeAtomic(filePath: string, content: string, overwrite?: boolean, cwd?: string): {
        success: boolean;
        bytesWritten: number;
    };
    /**
     * Atomic contiguous text replacement within a file.
     */
    applyReplaceContent(options: {
        filePath: string;
        targetContent: string;
        replacementContent: string;
        startLine?: number;
        endLine?: number;
        allowMultiple?: boolean;
    }, cwd?: string): Promise<{
        success: boolean;
        modified: boolean;
        bytesWritten?: number;
        error?: string;
    }>;
    /**
     * Atomic multi-chunk non-contiguous replacement within a file.
     */
    applyMultiReplace(options: {
        filePath: string;
        chunks: Array<{
            targetContent: string;
            replacementContent: string;
            startLine?: number;
            endLine?: number;
            allowMultiple?: boolean;
        }>;
    }, cwd?: string): Promise<{
        success: boolean;
        modified: boolean;
        bytesWritten?: number;
        error?: string;
    }>;
    stageFile(filePath: string, stagedContent: string, previousContent?: string | null): import("../../../core/contracts/patch-mutation.contracts.js").FileMutationEntry;
    listStaged(): readonly import("../../../core/contracts/patch-mutation.contracts.js").FileMutationEntry[];
    unstageFile(filePath: string): boolean;
    commitAll(): readonly import("../../../core/contracts/patch-mutation.contracts.js").FileMutationEntry[];
    revertAll(): readonly import("../../../core/contracts/patch-mutation.contracts.js").FileMutationEntry[];
    auditHealth(): import("../../../core/contracts/patch-mutation.contracts.js").PatchMutationHealthAuditReport;
    getMetrics(): import("../../../core/contracts/patch-mutation.contracts.js").PatchMutationMetricsReport;
    getGroupedMutations(groupBy?: any, sortBy?: any, direction?: any): readonly import("../../../core/contracts/patch-mutation.contracts.js").PatchMutationGroupedLane[];
    queryDsl(query: any): readonly import("../../../core/contracts/patch-mutation.contracts.js").FileMutationEntry[];
    bulkPurge(paths: readonly string[]): import("../../../core/contracts/patch-mutation.contracts.js").PatchBulkMutationResult;
    bulkCommit(): import("../../../core/contracts/patch-mutation.contracts.js").PatchBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
}
