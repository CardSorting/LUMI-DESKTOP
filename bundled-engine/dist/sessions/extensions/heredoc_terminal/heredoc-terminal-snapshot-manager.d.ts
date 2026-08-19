/**
 * heredoc-terminal-snapshot-manager.ts
 *
 * Frame-perfect snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for Heredoc & Terminal Subsystem (Phase 110 / ADR-086 / Target #86).
 */
import type { BroccoliHeredocTerminalSubstrate } from "./broccoli-heredoc-terminal-substrate.js";
import type { HeredocTerminalWorkspaceSnapshot } from "../../../core/contracts/heredoc-terminal.contracts.js";
export declare class HeredocTerminalSnapshotManager {
    private readonly substrate;
    private readonly snapshots;
    private readonly frameSnapshots;
    private readonly maxSnapshots;
    constructor(substrate: BroccoliHeredocTerminalSubstrate, maxSnapshots?: number);
    captureSnapshot(frameNumber?: number): HeredocTerminalWorkspaceSnapshot;
    takeSnapshot(snapshotId: string): HeredocTerminalWorkspaceSnapshot;
    restoreSnapshot(snapshotId: string): boolean;
    restoreFrameSnapshot(frameNumber: number): {
        success: boolean;
        latencyMs: number;
    };
    deleteSnapshot(snapshotId: string): boolean;
    clearAllSnapshots(): void;
    hasSnapshot(snapshotId: string): boolean;
    getSnapshotCount(): number;
}
