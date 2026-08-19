/**
 * [LAYER: SESSIONS EXTENSION]
 * Pass 151: Zero-Dependency Broccoli Retention Cleanup Service
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/agent-context/CleanupService.ts).
 * Automatic workspace memory retention garbage collection, lock file pruning, and temporary file purging
 * with unref'd interval timers. Zero external npm dependencies.
 */
import * as fs from "node:fs/promises";
import * as path from "node:path";
export class BroccoliRetentionCleanupService {
    workspaceRoot;
    cleanupInterval = null;
    lastRunAt = null;
    prunedLocksCount = 0;
    prunedTempFilesCount = 0;
    lastError = null;
    constructor(workspaceRoot = process.cwd()) {
        this.workspaceRoot = workspaceRoot;
    }
    /**
     * Starts background retention cleanup interval timer.
     */
    start(intervalMs = 60_000) {
        if (this.cleanupInterval)
            return;
        this.cleanupInterval = setInterval(() => {
            this.runBackgroundCleanup().catch((err) => {
                this.lastError = err instanceof Error ? err.message : String(err);
            });
        }, intervalMs);
        this.cleanupInterval.unref();
    }
    /**
     * Stops the background cleanup timer.
     */
    stop() {
        if (this.cleanupInterval) {
            clearInterval(this.cleanupInterval);
            this.cleanupInterval = null;
        }
    }
    /**
     * Purges stale lock files older than the specified max age.
     */
    async purgeStaleLocks(maxAgeMs = 60_000) {
        const lockDir = path.resolve(this.workspaceRoot, ".broccolidb", "locks");
        let count = 0;
        try {
            const entries = await fs.readdir(lockDir);
            const now = Date.now();
            for (const entry of entries) {
                if (!entry.endsWith(".lock"))
                    continue;
                const fullPath = path.join(lockDir, entry);
                try {
                    const stats = await fs.stat(fullPath);
                    if (now - stats.mtimeMs > maxAgeMs) {
                        await fs.unlink(fullPath);
                        count++;
                    }
                }
                catch {
                    // Stat/unlink failed
                }
            }
        }
        catch {
            // Lock directory does not exist yet
        }
        this.prunedLocksCount += count;
        return count;
    }
    /**
     * Cleans up temporary sidechain files and scratchpad artifacts.
     */
    async cleanupTempFiles(maxAgeMs = 86_400_000) {
        const tempDir = path.resolve(this.workspaceRoot, ".broccolidb", "temp");
        let count = 0;
        try {
            const entries = await fs.readdir(tempDir);
            const now = Date.now();
            for (const entry of entries) {
                const fullPath = path.join(tempDir, entry);
                try {
                    const stats = await fs.stat(fullPath);
                    if (now - stats.mtimeMs > maxAgeMs) {
                        await fs.unlink(fullPath);
                        count++;
                    }
                }
                catch {
                    // Ignored
                }
            }
        }
        catch {
            // Temp directory does not exist
        }
        this.prunedTempFilesCount += count;
        return count;
    }
    /**
     * Executes a full background cleanup pass.
     */
    async runBackgroundCleanup() {
        this.lastRunAt = Date.now();
        try {
            await this.purgeStaleLocks();
            await this.cleanupTempFiles();
            this.lastError = null;
        }
        catch (err) {
            this.lastError = err instanceof Error ? err.message : String(err);
        }
        return this.getMetrics();
    }
    /**
     * Returns current metrics for the cleanup service.
     */
    getMetrics() {
        return {
            lastRunAt: this.lastRunAt,
            prunedLocksCount: this.prunedLocksCount,
            prunedTempFilesCount: this.prunedTempFilesCount,
            lastError: this.lastError,
        };
    }
}
