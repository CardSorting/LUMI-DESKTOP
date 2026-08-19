/**
 * email-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback for the Native Email Subsystem (Phase 93 / ADR-123).
 */
import type { EmailSubstrateSnapshot } from "../../../core/contracts/email.contracts.js";
import { BroccoliEmailSubstrate } from "./broccoli-email-substrate.js";
export declare class EmailSnapshotManager {
    private substrate;
    private snapshots;
    constructor(substrate: BroccoliEmailSubstrate);
    captureFrame(frameIndex: number): void;
    createSnapshot(frameIndex: number): EmailSubstrateSnapshot;
    rewindToFrame(frameIndex: number): boolean;
    restoreSnapshot(frameIndex: number): boolean;
    getSnapshot(frameIndex: number): EmailSubstrateSnapshot | undefined;
    clear(): void;
}
