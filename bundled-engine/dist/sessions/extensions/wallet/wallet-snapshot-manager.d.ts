/**
 * wallet-snapshot-manager.ts
 *
 * High-performance frame snapshot manager for Autonomous Agent Wallet & DeFi Subsystem
 * enabling frame-perfect state capture and O(1) state rewind (< 0.05 ms SLA) (Phase 91/93 / ADR-123 / ADR-043).
 */
import type { WalletSubstrateSnapshot } from "../../../core/contracts/wallet.contracts.js";
import { BroccoliWalletSubstrate } from "./broccoli-wallet-substrate.js";
export declare class WalletSnapshotManager {
    private readonly substrate;
    private readonly frameSnapshots;
    private static readonly MAX_SNAPSHOTS;
    constructor(substrate: BroccoliWalletSubstrate);
    createSnapshot(): WalletSubstrateSnapshot;
    restoreSnapshot(snapshot: WalletSubstrateSnapshot): void;
    /**
     * Captures a deep workspace snapshot pinned to an execution frame.
     */
    captureSnapshot(frameIndex: number): WalletSubstrateSnapshot;
    /**
     * Restores workspace state to a captured execution frame in < 0.05 ms SLA.
     */
    restoreFrameSnapshot(frameIndex: number): {
        success: boolean;
        durationMs: number;
        error?: string;
    };
    captureFrame(frameIndex: number): WalletSubstrateSnapshot;
    rewindToFrame(frameIndex: number): boolean;
    getSnapshot(frameIndex: number): WalletSubstrateSnapshot | undefined;
    clear(): void;
}
