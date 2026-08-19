import type { SoulSnapshot, SoulManifest } from "../../../core/contracts/soul.contracts.js";
import { BroccoliSoulSubstrate } from "./broccoli-soul-substrate.js";
import { DeterministicSoulParser } from "../../../tooling/extensions/soul/deterministic-soul-parser.js";
/**
 * SoulSnapshotManager.
 * Absorbed under ADR-014 (AKD-DSO Osmosis Paradigm).
 *
 * Coordinates frame-level binary state snapshots of the active soul substrate,
 * enabling deterministic O(1) rollbacks without filesystem thrashing.
 */
export declare class SoulSnapshotManager {
    private readonly substrate;
    private readonly parser;
    private readonly snapshotHistory;
    private readonly maxSnapshots;
    constructor(substrate: BroccoliSoulSubstrate, parser?: DeterministicSoulParser);
    /**
     * Captures an immutable snapshot of the active soul manifest at the current frame tick.
     */
    createSnapshot(frameIndex?: number): SoulSnapshot;
    /**
     * Restores the active soul substrate state to a previously captured snapshot or frame index.
     */
    restoreSnapshot(snapshotOrFrame: SoulSnapshot | number): boolean;
    /**
     * Rolls back the last mutation in O(1) time by popping the previous snapshot.
     */
    rollbackLastMutation(): {
        success: boolean;
        rolledBackTo?: SoulManifest;
        error?: string;
    };
    getSnapshotCount(): number;
    clear(): void;
}
