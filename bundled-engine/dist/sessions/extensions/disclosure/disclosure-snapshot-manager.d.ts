/**
 * disclosure-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback (< 0.05 ms SLA)
 * for Tool Disclosure Subsystem (Phase 91 / ADR-043 / Target #83).
 */
import type { ToolDisclosureWorkspaceSnapshot } from "../../../core/contracts/tool-disclosure.contracts.js";
import { BroccoliDisclosureSubstrate } from "./broccoli-disclosure-substrate.js";
export interface ToolDisclosureSnapshotFrame {
    readonly frameId: number;
    readonly snapshotId: string;
    readonly timestamp: number;
    readonly snapshot: ToolDisclosureWorkspaceSnapshot;
}
export declare class ToolDisclosureSnapshotManager {
    private readonly substrate;
    private readonly snapshots;
    private readonly history;
    private readonly maxFrames;
    constructor(substrate: BroccoliDisclosureSubstrate, maxFrames?: number);
    captureFrame(frameIndex: number): ToolDisclosureWorkspaceSnapshot;
    captureSnapshot(frameId: number): ToolDisclosureWorkspaceSnapshot;
    restoreFrameSnapshot(frameIndex: number): {
        success: boolean;
        durationMs: number;
        error?: string;
    };
    rewindToFrame(frameIndex: number): boolean;
    getSnapshot(frameIndex: number): ToolDisclosureWorkspaceSnapshot | undefined;
    clear(): void;
    getHistory(): readonly ToolDisclosureSnapshotFrame[];
}
