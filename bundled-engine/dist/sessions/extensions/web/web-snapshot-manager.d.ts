/**
 * web-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback for the Web Intelligence Subsystem (Phase 82 / ADR-034).
 */
import type { WebWorkspaceSnapshot } from "../../../core/contracts/web.contracts.js";
import { BroccoliWebSubstrate } from "./broccoli-web-substrate.js";
export declare class WebSnapshotManager {
    private substrate;
    private snapshots;
    constructor(substrate: BroccoliWebSubstrate);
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
    getSnapshot(frameIndex: number): WebWorkspaceSnapshot | undefined;
    /**
     * Clears all cached frame snapshots.
     */
    clear(): void;
}
