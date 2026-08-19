/**
 * turn-retry-snapshot-manager.ts
 *
 * High-performance frame snapshot manager for Turn Retry State Machine
 * enabling frame-perfect state capture and O(1) state rewind (< 0.05 ms SLA) (Phase 131 / ADR-107).
 */
import type { TurnRetryWorkspaceSnapshot } from "../../../core/contracts/turn-retry.contracts.js";
import { BroccoliTurnRetrySubstrate } from "./broccoli-turn-retry-substrate.js";
export declare class TurnRetrySnapshotManager {
    private readonly substrate;
    private readonly frameSnapshots;
    private static readonly MAX_SNAPSHOTS;
    constructor(substrate: BroccoliTurnRetrySubstrate);
    /**
     * Captures a deep workspace snapshot pinned to an execution frame.
     */
    captureSnapshot(frameIndex: number): TurnRetryWorkspaceSnapshot;
    /**
     * Restores workspace state to a captured execution frame in < 0.05 ms SLA.
     */
    restoreSnapshot(frameIndex: number): {
        success: boolean;
        durationMs: number;
        error?: string;
    };
    getSnapshot(frameIndex: number): TurnRetryWorkspaceSnapshot | undefined;
    clear(): void;
}
