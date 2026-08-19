import type { IBroccoliSearchSubstrate, ISearchSnapshotManager, SearchIndexSnapshot } from "../../../core/contracts/search.contracts.js";
/**
 * Deterministic Search State Snapshot Manager.
 *
 * Implements frame-perfect binary snapshotting and O(1) state restoration for
 * the session search and inverted index substrate.
 */
export declare class SearchSnapshotManager implements ISearchSnapshotManager {
    private readonly substrate;
    constructor(substrate: IBroccoliSearchSubstrate);
    createSnapshot(tick: number): SearchIndexSnapshot;
    restoreSnapshot(snapshot: SearchIndexSnapshot): void;
}
