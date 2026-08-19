/**
 * learning-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback for the Knowledge Graph substrate.
 */
import type { KnowledgeGraphSnapshot } from "../../../core/contracts/memory-curator.contracts.js";
import { BroccoliLearningSubstrate } from "./broccoli-learning-substrate.js";
export interface LearningSnapshotFrame {
    readonly frameId: number;
    readonly timestamp: number;
    readonly snapshot: KnowledgeGraphSnapshot;
}
export declare class LearningSnapshotManager {
    private readonly history;
    private readonly substrate;
    private readonly maxFrames;
    constructor(substrate: BroccoliLearningSubstrate, maxFrames?: number);
    /**
     * Captures an atomic snapshot associated with the given engine frame tick.
     */
    captureFrame(frameId: number): LearningSnapshotFrame;
    createSnapshot(frameId: number | string): LearningSnapshotFrame;
    /**
     * Rewinds the substrate to the exact state at frameId in O(1) time.
     */
    rewindToFrame(frameId: number): boolean;
    restoreSnapshot(frameIdOrSnapshot: number | string | KnowledgeGraphSnapshot): boolean;
    getHistory(): readonly LearningSnapshotFrame[];
    clear(): void;
}
