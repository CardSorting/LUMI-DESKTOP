/**
 * otlp-snapshot-manager.ts
 *
 * Frame-perfect snapshot manager for the OpenTelemetry (OTLP) Subsystem (Phase 98 / ADR-128).
 * Ensures O(1) rollback guarantees (<0.05ms p95) under the AKD-DSO Monolith architecture.
 */
import type { OtlpSubstrateSnapshot } from "../../../core/contracts/otlp.contracts.js";
import { BroccoliOtlpSubstrate } from "./broccoli-otlp-substrate.js";
export declare class OtlpSnapshotManager {
    private readonly substrate;
    private readonly frames;
    constructor(substrate: BroccoliOtlpSubstrate);
    captureFrame(frameId: number): void;
    createSnapshot(frameId?: number): OtlpSubstrateSnapshot;
    rewindToFrame(frameId: number): boolean;
    restoreSnapshot(snapshotOrFrameId: OtlpSubstrateSnapshot | number): boolean;
    pruneFramesBefore(frameId: number): void;
    hasFrame(frameId: number): boolean;
    clear(): void;
}
