/**
 * schema-sanitizer-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and sub-millisecond O(1) state rollback (< 0.05 ms SLA)
 * for Schema Sanitizer Subsystem (Phase 139 / ADR-115 / Target #80).
 */
import type { BroccoliSchemaSanitizerSubstrate } from "./broccoli-schema-sanitizer-substrate.js";
import type { SchemaSanitizerWorkspaceSnapshot } from "../../../core/contracts/schema-sanitizer.contracts.js";
export interface SchemaSanitizerSnapshotFrame {
    readonly frameId: number;
    readonly snapshotId: string;
    readonly timestamp: number;
    readonly snapshot: SchemaSanitizerWorkspaceSnapshot;
}
export declare class SchemaSanitizerSnapshotManager {
    private readonly substrate;
    private readonly history;
    private readonly snapshotStorage;
    private readonly maxFrames;
    constructor(substrate: BroccoliSchemaSanitizerSubstrate, maxFrames?: number);
    takeSnapshot(snapshotId: string): SchemaSanitizerWorkspaceSnapshot;
    captureSnapshot(frameId: number): SchemaSanitizerWorkspaceSnapshot;
    restoreFrameSnapshot(frameId: number): {
        success: boolean;
        durationMs: number;
        error?: string;
    };
    restoreSnapshot(snapshotId: string): boolean;
    deleteSnapshot(snapshotId: string): boolean;
    clearAllSnapshots(): void;
    hasSnapshot(snapshotId: string): boolean;
    getSnapshotCount(): number;
    getHistory(): readonly SchemaSanitizerSnapshotFrame[];
}
