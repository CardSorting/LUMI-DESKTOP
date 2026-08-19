/**
 * media-source-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for Media Source Resolution Subsystem (Phase 122 / ADR-098 / Target #55).
 */
import type { BroccoliMediaSourceSubstrate } from "./broccoli-media-source-substrate.js";
import type { MediaSourceWorkspaceSnapshot } from "../../../core/contracts/media-source.contracts.js";
export declare class MediaSourceSnapshotManager {
    private readonly substrate;
    private readonly snapshotStorage;
    constructor(substrate: BroccoliMediaSourceSubstrate);
    takeSnapshot(snapshotId: string): MediaSourceWorkspaceSnapshot;
    restoreSnapshot(snapshotId: string): boolean;
    deleteSnapshot(snapshotId: string): boolean;
    clearAllSnapshots(): void;
    hasSnapshot(snapshotId: string): boolean;
    getSnapshotCount(): number;
}
