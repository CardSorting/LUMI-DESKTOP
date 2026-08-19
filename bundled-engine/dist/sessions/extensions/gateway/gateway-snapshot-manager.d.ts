/**
 * gateway-snapshot-manager.ts
 *
 * Frame-perfect binary snapshotting and O(1) state rollback for the Native Gateway Subsystem (Phase 94 / ADR-124).
 */
import type { GatewayStateSnapshot, GatewaySubstrateSnapshot } from "../../../core/contracts/gateway.contracts.js";
import { BroccoliGatewaySubstrate } from "./broccoli-gateway-substrate.js";
import { GatewayDeliveryLedger } from "./gateway-delivery-ledger.js";
export declare class GatewaySnapshotManager {
    private substrate;
    private ledger?;
    private snapshots;
    constructor(substrate: BroccoliGatewaySubstrate, ledger?: GatewayDeliveryLedger);
    captureFrame(frameIndex: number): void;
    createSnapshot(frameIndex: number): GatewayStateSnapshot;
    rewindToFrame(frameIndex: number): boolean;
    restoreSnapshot(snapshot: GatewayStateSnapshot | GatewaySubstrateSnapshot): void;
    getSnapshot(frameIndex: number): GatewaySubstrateSnapshot | undefined;
    clear(): void;
}
