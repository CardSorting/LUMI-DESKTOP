import * as crypto from "node:crypto";
export class SkillTreeSnapshotManager {
    substrate;
    snapshots = new Map();
    history = [];
    constructor(substrate) {
        this.substrate = substrate;
    }
    createSnapshot(tickIndex) {
        const timestamp = Date.now();
        const snapshotId = `snap-skill-${tickIndex}-${crypto.randomBytes(4).toString("hex")}`;
        const nodes = this.substrate.getAllNodes().map((n) => ({ ...n }));
        const record = {
            snapshotId,
            tickIndex,
            timestamp,
            nodes: Object.freeze(nodes),
        };
        this.snapshots.set(snapshotId, record);
        this.history.push({ snapshotId, tickIndex, timestamp });
        return snapshotId;
    }
    restoreSnapshot(snapshotId) {
        const record = this.snapshots.get(snapshotId);
        if (!record)
            return false;
        this.substrate.initialize(record.nodes);
        return true;
    }
    rollbackLastMutation() {
        if (this.history.length === 0)
            return false;
        const last = this.history[this.history.length - 1];
        return this.restoreSnapshot(last.snapshotId);
    }
    getSnapshotHistory() {
        return Object.freeze([...this.history]);
    }
}
