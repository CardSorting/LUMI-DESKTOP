/**
 * lsp-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback for the LSP Code Intelligence substrate.
 */
import type { LspWorkspaceSnapshot } from "../../../core/contracts/lsp.contracts.js";
import { BroccoliLspSubstrate } from "./broccoli-lsp-substrate.js";
export interface LspSnapshotFrame {
    readonly frameId: number;
    readonly timestamp: number;
    readonly snapshot: LspWorkspaceSnapshot;
}
export declare class LspSnapshotManager {
    private readonly history;
    private readonly substrate;
    private readonly maxFrames;
    constructor(substrate: BroccoliLspSubstrate, maxFrames?: number);
    /**
     * Captures an atomic snapshot of LSP documents and diagnostics at the given frame tick.
     */
    captureFrame(frameId: number): LspSnapshotFrame;
    /**
     * Restores LSP documents and diagnostics to the exact frameId in O(1) time.
     */
    rewindToFrame(frameId: number): boolean;
    getHistory(): readonly LspSnapshotFrame[];
    clear(): void;
}
