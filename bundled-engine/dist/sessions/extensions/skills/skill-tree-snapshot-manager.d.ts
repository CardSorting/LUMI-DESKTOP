import type { ISkillTreeSnapshotManager, IBroccoliSkillTreeSubstrate } from "../../../core/contracts/skills.contracts.js";
export declare class SkillTreeSnapshotManager implements ISkillTreeSnapshotManager {
    private readonly substrate;
    private readonly snapshots;
    private readonly history;
    constructor(substrate: IBroccoliSkillTreeSubstrate);
    createSnapshot(tickIndex: number): string;
    restoreSnapshot(snapshotId: string): boolean;
    rollbackLastMutation(): boolean;
    getSnapshotHistory(): readonly {
        snapshotId: string;
        tickIndex: number;
        timestamp: number;
    }[];
}
