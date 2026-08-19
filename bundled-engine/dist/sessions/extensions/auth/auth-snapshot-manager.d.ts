/**
 * auth-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback (< 0.05 ms SLA)
 * for Identity Federation & Token Lease Subsystem (Phase 98 / ADR-052 / Target #69).
 */
import type { AuthWorkspaceSnapshot } from "../../../core/contracts/identity-federation.contracts.js";
import type { BroccoliAuthSubstrate } from "./broccoli-auth-substrate.js";
export declare class AuthSnapshotManager {
    private readonly substrate;
    private readonly frameSnapshots;
    private readonly namedSnapshots;
    private static readonly MAX_SNAPSHOTS;
    constructor(substrate: BroccoliAuthSubstrate);
    captureSnapshot(frameIndex: number): AuthWorkspaceSnapshot;
    captureFrame(frameIndex: number): void;
    restoreFrameSnapshot(frameIndex: number): {
        success: boolean;
        durationMs: number;
        error?: string;
    };
    rewindToFrame(frameIndex: number): boolean;
    takeSnapshot(name: string): AuthWorkspaceSnapshot;
    restoreSnapshot(name: string): boolean;
    getSnapshot(frameIndex: number): AuthWorkspaceSnapshot | undefined;
    clear(): void;
}
