/**
 * skill-linter-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for Skill Tree Linter Subsystem (Phase 135 / ADR-111 / Target #75).
 */
import type { BroccoliSkillLinterSubstrate } from "./broccoli-skill-linter-substrate.js";
import type { SkillLinterWorkspaceSnapshot } from "../../../core/contracts/skill-linter.contracts.js";
export interface SkillLinterSnapshotFrame {
    readonly frameId: number;
    readonly snapshotId: string;
    readonly timestamp: number;
    readonly snapshot: SkillLinterWorkspaceSnapshot;
}
export declare class SkillLinterSnapshotManager {
    private readonly substrate;
    private readonly history;
    private readonly snapshotStorage;
    private readonly maxFrames;
    constructor(substrate: BroccoliSkillLinterSubstrate, maxFrames?: number);
    takeSnapshot(snapshotId: string): SkillLinterWorkspaceSnapshot;
    captureSnapshot(frameId: number): SkillLinterWorkspaceSnapshot;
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
    getHistory(): readonly SkillLinterSnapshotFrame[];
}
