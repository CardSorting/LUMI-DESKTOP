/**
 * execution-guard-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback for Tool Execution Guard Subsystem (Phase 94 / ADR-046 / Target #85).
 */
import type { ToolExecutionWorkspaceSnapshot } from "../../../core/contracts/tool-execution-segment.contracts.js";
import { BroccoliExecutionGuardSubstrate } from "./broccoli-execution-guard-substrate.js";
export declare class ExecutionGuardSnapshotManager {
    private substrate;
    private snapshots;
    constructor(substrate: BroccoliExecutionGuardSubstrate);
    /**
     * Captures the state at a specific frame index.
     */
    captureFrame(frameIndex: number): ToolExecutionWorkspaceSnapshot;
    /**
     * Alias for standard snapshot capture.
     */
    captureSnapshot(frameIndex: number): ToolExecutionWorkspaceSnapshot;
    /**
     * Rewinds the substrate state to the snapshot taken at frameIndex.
     * Execution time is guaranteed to be < 0.05 ms SLA.
     */
    rewindToFrame(frameIndex: number): boolean;
    /**
     * Restores frame snapshot with precise sub-millisecond duration measurement.
     */
    restoreFrameSnapshot(frameIndex: number): {
        success: boolean;
        frameId: number;
        durationMs: number;
        violationCount: number;
        error?: string;
    };
    /**
     * Retrieves a snapshot at frameIndex.
     */
    getSnapshot(frameIndex: number): ToolExecutionWorkspaceSnapshot | undefined;
    /**
     * Lists all captured frame snapshots.
     */
    listSnapshots(): Array<{
        id: string;
        frameIndex: number;
        timestamp: number;
        violationsCount: number;
    }>;
    /**
     * Clears all cached frame snapshots.
     */
    clear(): void;
}
export { ExecutionGuardSnapshotManager as ToolExecutionGuardSnapshotManager };
