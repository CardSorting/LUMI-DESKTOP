/**
 * url-safety-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for SSRF Defense Firewall & URL Normalizer Subsystem (Phase 118 / ADR-094 / Target #87).
 */
import type { BroccoliUrlSafetySubstrate } from "./broccoli-url-safety-substrate.js";
import type { UrlSafetyWorkspaceSnapshot } from "../../../core/contracts/url-safety.contracts.js";
export declare class UrlSafetySnapshotManager {
    private readonly substrate;
    private readonly snapshotStorage;
    private readonly frameIndex;
    private readonly maxSnapshots;
    constructor(substrate: BroccoliUrlSafetySubstrate);
    takeSnapshot(snapshotId: string, frameNumber?: number): UrlSafetyWorkspaceSnapshot;
    restoreSnapshot(snapshotId: string): boolean;
    restoreFrame(frameNumber: number): boolean;
    deleteSnapshot(snapshotId: string): boolean;
    clearAllSnapshots(): void;
    hasSnapshot(snapshotId: string): boolean;
    getSnapshotCount(): number;
}
