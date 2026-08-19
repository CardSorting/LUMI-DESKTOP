/**
 * skin-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback for Terminal Skin Subsystem (Phase 100 / ADR-054).
 */
import type { SkinWorkspaceSnapshot } from "../../../core/contracts/terminal-skin.contracts.js";
import { BroccoliSkinSubstrate } from "./broccoli-skin-substrate.js";
export declare class SkinSnapshotManager {
    private substrate;
    private snapshots;
    constructor(substrate: BroccoliSkinSubstrate);
    /**
     * Captures the terminal skin workspace state at frameIndex.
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
    getSnapshot(frameIndex: number): SkinWorkspaceSnapshot | undefined;
    /**
     * Clears all cached frame snapshots.
     */
    clear(): void;
}
