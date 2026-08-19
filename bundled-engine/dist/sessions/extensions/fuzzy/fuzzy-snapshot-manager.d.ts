/**
 * fuzzy-snapshot-manager.ts
 *
 * Frame-perfect binary snapshots and instant O(1) state rollback for the
 * fuzzy matching substrate (Phase 103 / ADR-057).
 */
import type { FuzzyWorkspaceSnapshot } from "../../../core/contracts/fuzzy-matcher.contracts.js";
import { BroccoliFuzzySubstrate } from "./broccoli-fuzzy-substrate.js";
export declare class FuzzySnapshotManager {
    private substrate;
    private snapshots;
    constructor(substrate: BroccoliFuzzySubstrate);
    captureFrame(frameId: number): FuzzyWorkspaceSnapshot;
    rewindToFrame(frameId: number): boolean;
    clearSnapshots(): void;
    getSnapshotCount(): number;
}
