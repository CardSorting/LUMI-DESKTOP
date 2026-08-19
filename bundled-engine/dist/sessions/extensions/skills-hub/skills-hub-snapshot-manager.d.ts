/**
 * skills-hub-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback for Skills Hub Subsystem (Phase 89 / ADR-041).
 */
import type { SkillsHubWorkspaceSnapshot } from "../../../core/contracts/skills-hub.contracts.js";
import { BroccoliSkillsHubSubstrate } from "./broccoli-skills-hub-substrate.js";
export declare class SkillsHubSnapshotManager {
    private substrate;
    private snapshots;
    constructor(substrate: BroccoliSkillsHubSubstrate);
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
    getSnapshot(frameIndex: number): SkillsHubWorkspaceSnapshot | undefined;
    /**
     * Clears all cached frame snapshots.
     */
    clear(): void;
}
