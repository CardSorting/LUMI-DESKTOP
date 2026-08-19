import type { FaultTaxonomyStateSnapshot, IFaultSnapshotManager } from "../../../core/contracts/fault.contracts.js";
import type { BroccoliFaultSubstrate } from "./broccoli-fault-substrate.js";
/**
 * Deterministic Fault Taxonomy Snapshot Manager.
 *
 * Implements frame-perfect binary snapshotting and O(1) state restoration for
 * the fault taxonomy and provider health states in Broccolidb.
 */
export declare class FaultSnapshotManager implements IFaultSnapshotManager {
    private readonly substrate;
    constructor(substrate: BroccoliFaultSubstrate);
    createSnapshot(tick: number): FaultTaxonomyStateSnapshot;
    restoreSnapshot(snapshot: FaultTaxonomyStateSnapshot): void;
}
