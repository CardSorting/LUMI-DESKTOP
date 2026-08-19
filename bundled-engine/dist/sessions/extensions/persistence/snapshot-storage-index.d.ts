import type { GameStateSnapshot } from "../../../core/contracts/session.contracts.js";
export interface SnapshotMetadata {
    snapshotId: string;
    sessionId: string;
    frameIndex: number;
    createdAt: number;
}
/**
 * SnapshotStorageIndex.
 * Absorbed from packages/server/src/snapshots.ts (Pass 38 / ADR-012).
 *
 * Stores and indexes GameStateSnapshot objects by session ID and frame index.
 */
export declare class SnapshotStorageIndex {
    private readonly snapshots;
    saveSnapshot(snapshot: GameStateSnapshot): void;
    getSnapshot(snapshotId: string): GameStateSnapshot | undefined;
    listSnapshotsForSession(sessionId: string): SnapshotMetadata[];
}
