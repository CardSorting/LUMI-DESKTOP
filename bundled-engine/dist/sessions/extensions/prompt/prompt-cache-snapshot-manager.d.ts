/**
 * prompt-cache-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback (< 0.05 ms SLA)
 * for Prompt Cache Subsystem (Phase 93 / ADR-045 / Target #82).
 */
import type { PromptCacheWorkspaceSnapshot } from "../../../core/contracts/prompt-cache.contracts.js";
import { BroccoliPromptCacheSubstrate } from "./broccoli-prompt-cache-substrate.js";
export interface PromptCacheSnapshotFrame {
    readonly frameId: number;
    readonly snapshotId: string;
    readonly timestamp: number;
    readonly snapshot: PromptCacheWorkspaceSnapshot;
}
export declare class PromptCacheSnapshotManager {
    private readonly substrate;
    private readonly snapshots;
    private readonly history;
    private readonly maxFrames;
    constructor(substrate: BroccoliPromptCacheSubstrate, maxFrames?: number);
    captureFrame(frameIndex: number): PromptCacheWorkspaceSnapshot;
    captureSnapshot(frameId: number): PromptCacheWorkspaceSnapshot;
    restoreFrameSnapshot(frameIndex: number): {
        success: boolean;
        durationMs: number;
        error?: string;
    };
    rewindToFrame(frameIndex: number): boolean;
    getSnapshot(frameIndex: number): PromptCacheWorkspaceSnapshot | undefined;
    clear(): void;
    getHistory(): readonly PromptCacheSnapshotFrame[];
}
