/**
 * clarify-snapshot-manager.ts
 *
 * High-performance frame snapshot manager for the Clarification & Intent Disambiguation Subsystem
 * enabling frame-perfect state capture and O(1) state rewind (< 0.05 ms SLA) (Phase 85 / ADR-037).
 */
import type { ClarifyWorkspaceSnapshot } from "../../../core/contracts/clarify.contracts.js";
import { BroccoliClarifySubstrate } from "./broccoli-clarify-substrate.js";
export declare class ClarifySnapshotManager {
    private readonly substrate;
    private readonly frameSnapshots;
    private static readonly MAX_SNAPSHOTS;
    constructor(substrate: BroccoliClarifySubstrate);
    /**
     * Captures a deep workspace snapshot pinned to a specific execution frame.
     */
    captureSnapshot(frameIndex: number): ClarifyWorkspaceSnapshot;
    /**
     * Restores workspace state to a captured execution frame in < 0.05 ms SLA.
     */
    restoreSnapshot(frameIndex: number): {
        success: boolean;
        durationMs: number;
        error?: string;
    };
    getSnapshot(frameIndex: number): ClarifyWorkspaceSnapshot | undefined;
    clear(): void;
}
