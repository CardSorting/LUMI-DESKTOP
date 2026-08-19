/**
 * [LAYER: SESSIONS EXTENSION]
 * Pass 139: Zero-Dependency Broccoli Rollback Coordinator
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/orchestration/RollbackCoordinator.ts).
 * Captures pre-edit file content snapshots before file mutations and executes multi-file atomic
 * transaction restorations upon edit failures or abort signals. Zero external npm dependencies.
 */
export interface FileSnapshotRecord {
    snapshotId: string;
    filePath: string;
    content: string;
    capturedAt: number;
}
export interface RollbackResult {
    restored: string[];
    failed: string[];
}
export declare class BroccoliRollbackCoordinator {
    private readonly workspaceRoot;
    private readonly snapshots;
    constructor(workspaceRoot?: string);
    /**
     * Captures in-memory content snapshots for a list of files before mutation.
     */
    snapshotBefore(files: string[]): Promise<string[]>;
    /**
     * Restores files to their exact pre-edit snapshot content.
     */
    restore(snapshotIds: string[]): Promise<RollbackResult>;
}
