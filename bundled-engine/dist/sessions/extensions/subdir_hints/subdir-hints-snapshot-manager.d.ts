/**
 * subdir-hints-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for Subdirectory Hints Subsystem (Phase 129 / ADR-105 / Target #84).
 */
import type { BroccoliSubdirHintsSubstrate } from "./broccoli-subdir-hints-substrate.js";
import type { SubdirectoryHintsWorkspaceSnapshot } from "../../../core/contracts/subdirectory-hints.contracts.js";
export interface SubdirectoryHintsSnapshotFrame {
    readonly frameId: string;
    readonly timestamp: number;
    readonly snapshot: SubdirectoryHintsWorkspaceSnapshot;
}
export declare class SubdirHintsSnapshotManager {
    private readonly substrate;
    private readonly snapshotStorage;
    private readonly history;
    private readonly maxFrames;
    constructor(substrate: BroccoliSubdirHintsSubstrate, maxFrames?: number);
    takeSnapshot(snapshotId: string | number): SubdirectoryHintsWorkspaceSnapshot;
    captureSnapshot(frameId: string | number): SubdirectoryHintsWorkspaceSnapshot;
    restoreFrameSnapshot(snapshotId: string | number): {
        success: boolean;
        durationMs: number;
        error?: string;
    };
    restoreSnapshot(snapshotId: string | number): boolean;
    rewindToFrame(snapshotId: string | number): boolean;
    deleteSnapshot(snapshotId: string | number): boolean;
    clearAllSnapshots(): void;
    hasSnapshot(snapshotId: string | number): boolean;
    getSnapshotCount(): number;
    getHistory(): readonly SubdirectoryHintsSnapshotFrame[];
}
