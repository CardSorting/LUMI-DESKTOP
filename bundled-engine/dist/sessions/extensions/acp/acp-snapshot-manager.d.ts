/**
 * acp-snapshot-manager.ts
 *
 * Frame-perfect snapshot manager for the Agent Client Protocol (ACP) Subsystem (Phase 99 / ADR-129).
 * Ensures O(1) rollback guarantees (<0.05ms p95) under the AKD-DSO Monolith architecture.
 */
import type { AcpSubstrateSnapshot } from "../../../core/contracts/acp.contracts.js";
import { BroccoliAcpSubstrate } from "./broccoli-acp-substrate.js";
export declare class AcpSnapshotManager {
    private readonly substrate;
    private readonly frames;
    constructor(substrate: BroccoliAcpSubstrate);
    captureFrame(frameId: number): void;
    createSnapshot(frameId?: number): AcpSubstrateSnapshot;
    rewindToFrame(frameId: number): boolean;
    restoreSnapshot(snapshotOrFrameId: AcpSubstrateSnapshot | number): boolean;
    pruneFramesBefore(frameId: number): void;
    hasFrame(frameId: number): boolean;
    clear(): void;
}
