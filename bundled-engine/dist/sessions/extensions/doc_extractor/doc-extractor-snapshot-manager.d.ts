/**
 * doc-extractor-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for Structured Document Extractor and Opaque Write Guard Subsystem (Phase 116 / ADR-092 / Target #49).
 */
import type { BroccoliDocExtractorSubstrate } from "./broccoli-doc-extractor-substrate.js";
import type { DocExtractorWorkspaceSnapshot } from "../../../core/contracts/doc-extractor.contracts.js";
export declare class DocExtractorSnapshotManager {
    private readonly substrate;
    private readonly snapshotStorage;
    constructor(substrate: BroccoliDocExtractorSubstrate);
    takeSnapshot(snapshotId: string): DocExtractorWorkspaceSnapshot;
    restoreSnapshot(snapshotId: string): boolean;
    deleteSnapshot(snapshotId: string): boolean;
    clearAllSnapshots(): void;
    hasSnapshot(snapshotId: string): boolean;
    getSnapshotCount(): number;
}
