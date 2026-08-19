/**
 * [LAYER: SESSIONS EXTENSION]
 * Pass 151: Zero-Dependency Broccoli Retention Cleanup Service
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/agent-context/CleanupService.ts).
 * Automatic workspace memory retention garbage collection, lock file pruning, and temporary file purging
 * with unref'd interval timers. Zero external npm dependencies.
 */
export interface CleanupMetrics {
    lastRunAt: number | null;
    prunedLocksCount: number;
    prunedTempFilesCount: number;
    lastError: string | null;
}
export declare class BroccoliRetentionCleanupService {
    private readonly workspaceRoot;
    private cleanupInterval;
    private lastRunAt;
    private prunedLocksCount;
    private prunedTempFilesCount;
    private lastError;
    constructor(workspaceRoot?: string);
    /**
     * Starts background retention cleanup interval timer.
     */
    start(intervalMs?: number): void;
    /**
     * Stops the background cleanup timer.
     */
    stop(): void;
    /**
     * Purges stale lock files older than the specified max age.
     */
    purgeStaleLocks(maxAgeMs?: number): Promise<number>;
    /**
     * Cleans up temporary sidechain files and scratchpad artifacts.
     */
    cleanupTempFiles(maxAgeMs?: number): Promise<number>;
    /**
     * Executes a full background cleanup pass.
     */
    runBackgroundCleanup(): Promise<CleanupMetrics>;
    /**
     * Returns current metrics for the cleanup service.
     */
    getMetrics(): CleanupMetrics;
}
