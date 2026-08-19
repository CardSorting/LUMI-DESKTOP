/**
 * preflight-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for Pre-Exec Security Scanner Subsystem (Phase 113 / ADR-089 / Target #79).
 */
import type { BroccoliPreflightSubstrate } from "./broccoli-preflight-substrate.js";
import type { PreflightWorkspaceSnapshot } from "../../../core/contracts/preflight-scanner.contracts.js";
export interface PreflightSnapshotFrame {
    readonly frameId: number;
    readonly snapshotId: string;
    readonly timestamp: number;
    readonly snapshot: PreflightWorkspaceSnapshot;
}
export declare class PreflightSnapshotManager {
    private readonly substrate;
    private readonly history;
    private readonly snapshotStorage;
    private readonly maxFrames;
    constructor(substrate: BroccoliPreflightSubstrate, maxFrames?: number);
    takeSnapshot(snapshotId: string): PreflightWorkspaceSnapshot;
    captureSnapshot(frameId: number): PreflightWorkspaceSnapshot;
    restoreFrameSnapshot(frameId: number): {
        success: boolean;
        durationMs: number;
        error?: string;
    };
    restoreSnapshot(snapshotId: string): boolean;
    deleteSnapshot(snapshotId: string): boolean;
    clearAllSnapshots(): void;
    hasSnapshot(snapshotId: string): boolean;
    getSnapshotCount(): number;
    getHistory(): readonly PreflightSnapshotFrame[];
}
