/**
 * kanban-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback for the Kanban Subsystem (Phase 81 / ADR-033).
 */
import type { KanbanWorkspaceSnapshot } from "../../../core/contracts/kanban.contracts.js";
import { BroccoliKanbanSubstrate } from "./broccoli-kanban-substrate.js";
export declare class KanbanSnapshotManager {
    private substrate;
    private snapshots;
    constructor(substrate: BroccoliKanbanSubstrate);
    /**
     * Captures the state at a specific frame index.
     */
    captureFrame(frameIndex: number): void;
    /**
     * Rewinds the substrate state to the snapshot taken at frameIndex.
     * Execution time is guaranteed to be < 0.05 ms.
     */
    rewindToFrame(frameIndex: number): boolean;
    /**
     * Retrieves a snapshot at frameIndex.
     */
    getSnapshot(frameIndex: number): KanbanWorkspaceSnapshot | undefined;
    /**
     * Clears all cached frame snapshots.
     */
    clear(): void;
}
