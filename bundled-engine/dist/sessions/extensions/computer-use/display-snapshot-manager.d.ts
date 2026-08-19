/**
 * display-snapshot-manager.ts
 *
 * High-performance frame snapshot manager for Virtual Display & Computer Use
 * enabling frame-perfect state capture and O(1) state rewind (< 0.05 ms SLA) (Phase 88 / ADR-040).
 */
import type { ComputerWorkspaceSnapshot } from "../../../core/contracts/computer-use.contracts.js";
import { BroccoliDisplaySubstrate } from "./broccoli-display-substrate.js";
export declare class DisplaySnapshotManager {
    private readonly substrate;
    private readonly frameSnapshots;
    private static readonly MAX_SNAPSHOTS;
    constructor(substrate: BroccoliDisplaySubstrate);
    /**
     * Captures a deep workspace snapshot pinned to an execution frame.
     */
    captureSnapshot(frameIndex: number): ComputerWorkspaceSnapshot;
    /**
     * Restores workspace state to a captured execution frame in < 0.05 ms SLA.
     */
    restoreSnapshot(frameIndex: number): {
        success: boolean;
        durationMs: number;
        error?: string;
    };
    getSnapshot(frameIndex: number): ComputerWorkspaceSnapshot | undefined;
    clear(): void;
}
