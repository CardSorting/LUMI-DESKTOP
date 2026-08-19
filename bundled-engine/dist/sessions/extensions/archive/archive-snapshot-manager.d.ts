/**
 * archive-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback (< 0.05 ms SLA)
 * for Session Archive Subsystem (Phase 99 / ADR-053 / Target #70).
 */
import type { ArchiveWorkspaceSnapshot } from "../../../core/contracts/session-archive.contracts.js";
import type { BroccoliArchiveSubstrate } from "./broccoli-archive-substrate.js";
export declare class ArchiveSnapshotManager {
    private readonly substrate;
    private readonly frameSnapshots;
    private readonly namedSnapshots;
    private static readonly MAX_SNAPSHOTS;
    constructor(substrate: BroccoliArchiveSubstrate);
    captureSnapshot(frameIndex: number): ArchiveWorkspaceSnapshot;
    captureFrame(frameIndex: number): void;
    restoreFrameSnapshot(frameIndex: number): {
        success: boolean;
        durationMs: number;
        error?: string;
    };
    rewindToFrame(frameIndex: number): boolean;
    takeSnapshot(name: string): ArchiveWorkspaceSnapshot;
    restoreSnapshot(name: string): boolean;
    getSnapshot(frameIndex: number): ArchiveWorkspaceSnapshot | undefined;
    clear(): void;
}
