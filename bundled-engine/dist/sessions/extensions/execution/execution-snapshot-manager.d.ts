/**
 * execution-snapshot-manager.ts
 *
 * High-performance frame snapshot manager for Sandboxed Code Execution & Tool Calling
 * enabling frame-perfect state capture and O(1) state rewind (< 0.05 ms SLA) (Phase 82 / ADR-034).
 */
import type { ExecutionWorkspaceSnapshot } from "../../../core/contracts/execution.contracts.js";
import { BroccoliExecutionSubstrate } from "./broccoli-execution-substrate.js";
export declare class ExecutionSnapshotManager {
    private readonly substrate;
    private readonly frameSnapshots;
    private static readonly MAX_SNAPSHOTS;
    constructor(substrate: BroccoliExecutionSubstrate);
    /**
     * Captures a deep workspace snapshot pinned to an execution frame.
     */
    captureSnapshot(frameIndex: number): ExecutionWorkspaceSnapshot;
    /**
     * Restores workspace state to a captured execution frame in < 0.05 ms SLA.
     */
    restoreSnapshot(frameIndex: number): {
        success: boolean;
        durationMs: number;
        error?: string;
    };
    getSnapshot(frameIndex: number): ExecutionWorkspaceSnapshot | undefined;
    clear(): void;
}
