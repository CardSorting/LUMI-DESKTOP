/**
 * integrations-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback (< 0.05 ms SLA)
 * for the Enterprise Integrations Hub Subsystem (Phase 96 / ADR-126 / Target #72).
 */
import type { IntegrationsSubstrateSnapshot } from "../../../core/contracts/integrations.contracts.js";
import type { BroccoliIntegrationsSubstrate } from "./broccoli-integrations-substrate.js";
export declare class IntegrationsSnapshotManager {
    private readonly substrate;
    private readonly frameSnapshots;
    private readonly namedSnapshots;
    private static readonly MAX_SNAPSHOTS;
    constructor(substrate: BroccoliIntegrationsSubstrate);
    captureSnapshot(frameIndex: number): IntegrationsSubstrateSnapshot;
    captureFrame(frameIndex: number): void;
    restoreFrameSnapshot(frameIndex: number): {
        success: boolean;
        durationMs: number;
        error?: string;
    };
    rewindToFrame(frameIndex: number): boolean;
    takeSnapshot(name: string): IntegrationsSubstrateSnapshot;
    restoreSnapshot(name: string): boolean;
    getSnapshot(frameIndex: number): IntegrationsSubstrateSnapshot | undefined;
    clear(): void;
}
