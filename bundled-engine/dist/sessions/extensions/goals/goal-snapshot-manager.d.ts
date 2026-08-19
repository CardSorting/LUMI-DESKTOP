/**
 * Frame-Perfect Snapshot Manager for Goal Subsystem
 * Subsystem: Target #74 / ADR-117
 */
import type { GoalStateSnapshot } from "../../../core/contracts/goal.contracts.js";
import { BroccoliGoalSubstrate } from "./broccoli-goal-substrate.js";
export declare class GoalSnapshotManager {
    private readonly substrate;
    private readonly snapshots;
    constructor(substrate: BroccoliGoalSubstrate);
    createSnapshot(snapshotId: string): GoalStateSnapshot;
    captureSnapshot(snapshotId: string): GoalStateSnapshot;
    captureFrame(frameId: number): void;
    rewindToFrame(frameId: number): boolean;
    restoreSnapshot(snapshotId: string): boolean;
    hasSnapshot(snapshotId: string): boolean;
    deleteSnapshot(snapshotId: string): boolean;
    clear(): void;
}
