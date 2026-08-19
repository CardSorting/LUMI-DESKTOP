/**
 * terminal-cleaner-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for Terminal Cleaner Subsystem (Phase 136 / ADR-112 / Target #76).
 */
import type { BroccoliTerminalCleanerSubstrate } from "./broccoli-terminal-cleaner-substrate.js";
import type { TerminalCleanerWorkspaceSnapshot } from "../../../core/contracts/terminal-cleaner.contracts.js";
export interface TerminalCleanerSnapshotFrame {
    readonly frameId: number;
    readonly snapshotId: string;
    readonly timestamp: number;
    readonly snapshot: TerminalCleanerWorkspaceSnapshot;
}
export declare class TerminalCleanerSnapshotManager {
    private readonly substrate;
    private readonly history;
    private readonly snapshotStorage;
    private readonly maxFrames;
    constructor(substrate: BroccoliTerminalCleanerSubstrate, maxFrames?: number);
    takeSnapshot(snapshotId: string): TerminalCleanerWorkspaceSnapshot;
    captureSnapshot(frameId: number): TerminalCleanerWorkspaceSnapshot;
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
    getHistory(): readonly TerminalCleanerSnapshotFrame[];
}
