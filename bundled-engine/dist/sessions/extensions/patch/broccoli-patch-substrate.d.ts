/**
 * broccoli-patch-substrate.ts
 *
 * In-memory zero-GC Broccolidb substrate for transactional file staging,
 * mutation journals, and virtual filesystem coalescence (Phase 77 / ADR-029 / Target #74).
 */
import type { FileMutationEntry, FileMutationSnapshot, IBroccoliPatchSubstrate, PatchBulkMutationResult, PatchMutationDslQueryFilter, PatchMutationGroupBy, PatchMutationGroupedLane, PatchMutationHealthAuditReport, PatchMutationMetricsReport, PatchMutationSortBy, PatchMutationSortDirection } from "../../../core/contracts/patch-mutation.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliPatchSubstrate implements IBroccoliPatchSubstrate {
    private readonly staged;
    private readonly history;
    private totalStagedCount;
    private totalCommittedCount;
    private totalRevertedCount;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private mutationsTable?;
    private auditsTable?;
    constructor(dbKernel?: IBroccoliDatabaseKernel);
    private pushUndoRecord;
    undo(): boolean;
    redo(): boolean;
    stageFile(path: string, stagedContent: string | null, previousContent?: string | null): FileMutationEntry;
    getEntry(path: string): FileMutationEntry | undefined;
    getStagedFile(path: string): FileMutationEntry | undefined;
    listStaged(): readonly FileMutationEntry[];
    hasStaged(path: string): boolean;
    removeStaged(path: string): boolean;
    unstageFile(path: string): boolean;
    commitFile(path: string): boolean;
    revertFile(path: string): boolean;
    commitAll(): readonly FileMutationEntry[];
    revertAll(): readonly FileMutationEntry[];
    auditHealth(): PatchMutationHealthAuditReport;
    getMetrics(): PatchMutationMetricsReport;
    getGroupedMutations(groupBy?: PatchMutationGroupBy, sortBy?: PatchMutationSortBy, direction?: PatchMutationSortDirection): readonly PatchMutationGroupedLane[];
    queryMutationsDsl(query: PatchMutationDslQueryFilter | string): readonly FileMutationEntry[];
    private parseDslQuery;
    bulkPurgeStaged(paths: readonly string[]): PatchBulkMutationResult;
    bulkCommitStaged(): PatchBulkMutationResult;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(): FileMutationSnapshot;
    captureSnapshot(): FileMutationSnapshot;
    importSnapshot(snapshot: FileMutationSnapshot): void;
    restoreSnapshot(snapshot: FileMutationSnapshot): void;
    clear(): void;
}
