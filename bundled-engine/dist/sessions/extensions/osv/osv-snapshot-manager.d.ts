/**
 * osv-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for OSV Malware Scanner Subsystem (Phase 128 / ADR-104 / Target #81).
 */
import type { BroccoliOsvSubstrate } from "./broccoli-osv-substrate.js";
import type { OsvScannerWorkspaceSnapshot } from "../../../core/contracts/osv-scanner.contracts.js";
export interface OsvSnapshotFrame {
    readonly frameId: number;
    readonly snapshotId: string;
    readonly timestamp: number;
    readonly snapshot: OsvScannerWorkspaceSnapshot;
}
export declare class OsvSnapshotManager {
    private readonly substrate;
    private readonly history;
    private readonly snapshotStorage;
    private readonly maxFrames;
    constructor(substrate: BroccoliOsvSubstrate, maxFrames?: number);
    createSnapshot(snapshotId?: string): OsvScannerWorkspaceSnapshot;
    takeSnapshot(snapshotId: string): OsvScannerWorkspaceSnapshot;
    captureSnapshot(frameId: number): OsvScannerWorkspaceSnapshot;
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
    getHistory(): readonly OsvSnapshotFrame[];
}
export { OsvSnapshotManager as OsvScannerSnapshotManager };
