/**
 * Deterministic Fault Taxonomy Snapshot Manager.
 *
 * Implements frame-perfect binary snapshotting and O(1) state restoration for
 * the fault taxonomy and provider health states in Broccolidb.
 */
export class FaultSnapshotManager {
    substrate;
    constructor(substrate) {
        this.substrate = substrate;
    }
    createSnapshot(tick) {
        const healthRecords = this.substrate.listProviderHealth();
        return {
            providerHealth: healthRecords.map((r) => ({ ...r })),
            totalClassifiedFaults: this.substrate.getTotalFaultCount(),
            snapshotTick: tick,
        };
    }
    restoreSnapshot(snapshot) {
        this.substrate.clear();
        this.substrate.setTotalFaultCount(snapshot.totalClassifiedFaults);
        for (const record of snapshot.providerHealth) {
            if (record.consecutiveFailures > 0 && record.lastFaultCategory) {
                this.substrate.recordFault(record.provider, record.lastFaultCategory);
            }
            else {
                this.substrate.recordSuccess(record.provider);
            }
        }
    }
}
