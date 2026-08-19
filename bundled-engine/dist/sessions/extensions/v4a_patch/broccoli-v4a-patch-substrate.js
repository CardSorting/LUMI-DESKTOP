/**
 * broccoli-v4a-patch-substrate.ts
 *
 * In-memory Broccolidb repository storing applied V4A patch transactions,
 * modified file records, and aggregate engine metrics (Phase 119 / ADR-095 / Target #52).
 */
export class BroccoliV4aPatchSubstrate {
    patchHistory = [];
    totalPatchesParsed = 0;
    totalPatchesApplied = 0;
    totalHunksProcessed = 0;
    totalFilesModified = 0;
    recordParsedPatch(hunksCount) {
        this.totalPatchesParsed++;
        this.totalHunksProcessed += hunksCount;
    }
    recordAppliedPatch(result) {
        this.patchHistory.push(result);
        if (this.patchHistory.length > 500) {
            this.patchHistory.shift();
        }
        if (result.success) {
            this.totalPatchesApplied++;
            this.totalFilesModified += result.modifiedFiles.length;
        }
    }
    getPatchHistory() {
        return this.patchHistory;
    }
    getMetrics() {
        return {
            totalPatchesParsed: this.totalPatchesParsed,
            totalPatchesApplied: this.totalPatchesApplied,
            totalHunksProcessed: this.totalHunksProcessed,
            totalFilesModified: this.totalFilesModified,
        };
    }
    // Snapshot & Rollback
    createSnapshot(snapshotId) {
        return {
            snapshotId,
            timestamp: Date.now(),
            patchHistory: [...this.patchHistory],
            metrics: this.getMetrics(),
        };
    }
    restoreSnapshot(snapshot) {
        this.patchHistory.length = 0;
        this.patchHistory.push(...snapshot.patchHistory);
        this.totalPatchesParsed = snapshot.metrics.totalPatchesParsed;
        this.totalPatchesApplied = snapshot.metrics.totalPatchesApplied;
        this.totalHunksProcessed = snapshot.metrics.totalHunksProcessed;
        this.totalFilesModified = snapshot.metrics.totalFilesModified;
    }
    clear() {
        this.patchHistory.length = 0;
        this.totalPatchesParsed = 0;
        this.totalPatchesApplied = 0;
        this.totalHunksProcessed = 0;
        this.totalFilesModified = 0;
    }
}
