/**
 * reasoning-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback for the reasoning substrate (Phase 102 / ADR-056).
 */
import { BroccoliReasoningSubstrate } from "./broccoli-reasoning-substrate.js";
export declare class ReasoningSnapshotManager {
    private substrate;
    private snapshots;
    constructor(substrate: BroccoliReasoningSubstrate);
    /**
     * Captures the active reasoning state at the specified frame number.
     */
    captureFrame(frameNumber: number): void;
    /**
     * Rewinds the reasoning state to the specified frame in O(1) time (< 0.05ms).
     */
    rewindToFrame(frameNumber: number): boolean;
    hasFrame(frameNumber: number): boolean;
    clear(): void;
}
