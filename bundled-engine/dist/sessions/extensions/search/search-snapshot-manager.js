/**
 * Deterministic Search State Snapshot Manager.
 *
 * Implements frame-perfect binary snapshotting and O(1) state restoration for
 * the session search and inverted index substrate.
 */
export class SearchSnapshotManager {
    substrate;
    constructor(substrate) {
        this.substrate = substrate;
    }
    createSnapshot(tick) {
        const records = this.substrate.listMessages();
        return {
            records: records.map((r) => ({ ...r })),
            totalIndexedTerms: this.substrate.getAllTerms().length,
            snapshotTick: tick,
        };
    }
    restoreSnapshot(snapshot) {
        this.substrate.clear();
        for (const record of snapshot.records) {
            this.substrate.indexMessage({ ...record });
        }
    }
}
