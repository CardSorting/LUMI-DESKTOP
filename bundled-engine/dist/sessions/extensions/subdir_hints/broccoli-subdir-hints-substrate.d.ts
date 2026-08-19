/**
 * broccoli-subdir-hints-substrate.ts
 *
 * In-memory zero-GC Broccolidb repository storing discovered hints, loaded directory sets,
 * SHA-256 digest sets, virtual hint files, and telemetry metrics (Phase 129 / ADR-105 / Target #84).
 */
import type { DiscoveredSubdirHint, IBroccoliSubdirectoryHintsSubstrate, SubdirectoryHintRow, SubdirectoryHintsBulkMutationResult, SubdirectoryHintsConfig, SubdirectoryHintsDslQueryFilter, SubdirectoryHintsGroupBy, SubdirectoryHintsGroupedLane, SubdirectoryHintsHealthAuditReport, SubdirectoryHintsMetrics, SubdirectoryHintsMetricsReport, SubdirectoryHintsSortBy, SubdirectoryHintsSortDirection, SubdirectoryHintsWorkspaceSnapshot } from "../../../core/contracts/subdirectory-hints.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliSubdirHintsSubstrate implements IBroccoliSubdirectoryHintsSubstrate {
    private config;
    private readonly loadedDirectories;
    private readonly loadedDigests;
    private readonly discoveredHints;
    private readonly virtualHints;
    private metrics;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private hintsTable?;
    private auditsTable?;
    constructor(dbKernel?: IBroccoliDatabaseKernel);
    setConfig(config: Partial<SubdirectoryHintsConfig>): void;
    getConfig(): SubdirectoryHintsConfig;
    private pushUndoRecord;
    undo(): boolean;
    redo(): boolean;
    hasDirectory(dirPath: string): boolean;
    isDirectoryLoaded(dirPath: string): boolean;
    addLoadedDirectory(dirPath: string): void;
    markDirectoryLoaded(dirPath: string): void;
    getLoadedDirectories(): readonly string[];
    hasDigest(digest: string): boolean;
    isDigestLoaded(digest: string): boolean;
    markDigestLoaded(digest: string): void;
    addDiscoveredHint(hint: DiscoveredSubdirHint): void;
    getDiscoveredHints(): readonly DiscoveredSubdirHint[];
    registerVirtualHint(directoryPath: string, filename: string, content: string): void;
    getVirtualHint(directoryPath: string, filename: string): {
        directoryPath: string;
        filename: string;
        content: string;
    } | undefined;
    getVirtualHints(): ReadonlyArray<{
        directoryPath: string;
        filename: string;
        content: string;
    }>;
    getVirtualHintsForDirectory(directoryPath: string): Array<{
        filename: string;
        content: string;
    }>;
    recordCheck(pathsCount: number): void;
    recordDuplicateSkipped(): void;
    getMetrics(): SubdirectoryHintsMetrics;
    getMetricsReport(): SubdirectoryHintsMetricsReport;
    auditHealth(): SubdirectoryHintsHealthAuditReport;
    getGroupedHints(groupBy?: SubdirectoryHintsGroupBy, sortBy?: SubdirectoryHintsSortBy, direction?: SubdirectoryHintsSortDirection): readonly SubdirectoryHintsGroupedLane[];
    queryHintsDsl(query: SubdirectoryHintsDslQueryFilter | string): readonly SubdirectoryHintRow[];
    private parseDslQuery;
    bulkPurgeHints(hintKeys: readonly string[]): SubdirectoryHintsBulkMutationResult;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(): SubdirectoryHintsWorkspaceSnapshot;
    importSnapshot(snapshot: SubdirectoryHintsWorkspaceSnapshot): void;
    createSnapshot(snapshotId: string): SubdirectoryHintsWorkspaceSnapshot;
    restoreSnapshot(snapshot: SubdirectoryHintsWorkspaceSnapshot): void;
    clear(): void;
}
