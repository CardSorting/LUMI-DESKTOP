/**
 * profile-snapshot-manager.ts
 *
 * High-performance frame snapshot manager for Persistent Multi-Profile Subsystem
 * enabling frame-perfect state capture and O(1) state rewind (< 0.05 ms SLA) (Target #76 / ADR-119).
 */
import type { ProfileWorkspaceSnapshot } from "../../../core/contracts/profile.contracts.js";
import { BroccoliProfileSubstrate } from "./broccoli-profile-substrate.js";
export declare class ProfileSnapshotManager {
    private readonly substrate;
    private readonly frameSnapshots;
    private static readonly MAX_SNAPSHOTS;
    constructor(substrate: BroccoliProfileSubstrate);
    createSnapshot(): ProfileWorkspaceSnapshot;
    restoreSnapshot(snapshot: ProfileWorkspaceSnapshot): void;
    /**
     * Captures a deep workspace snapshot pinned to an execution frame.
     */
    captureSnapshot(frameIndex: number): ProfileWorkspaceSnapshot;
    /**
     * Restores workspace state to a captured execution frame in < 0.05 ms SLA.
     */
    restoreFrameSnapshot(frameIndex: number): {
        success: boolean;
        durationMs: number;
        error?: string;
    };
    getSnapshot(frameIndex: number): ProfileWorkspaceSnapshot | undefined;
    clear(): void;
}
