import type { CredentialStateSnapshot, ICredentialSnapshotManager, IBroccoliCredentialSubstrate, CredentialRotationStrategy } from "../../../core/contracts/credential.contracts.js";
/**
 * Frame-perfect binary snapshot and rollback manager for credential pools.
 */
export declare class CredentialSnapshotManager implements ICredentialSnapshotManager {
    private substrate;
    private currentStrategy;
    private totalRotations;
    constructor(substrate: IBroccoliCredentialSubstrate);
    setSubstrate(substrate: IBroccoliCredentialSubstrate): void;
    setStrategy(strategy: CredentialRotationStrategy): void;
    createSnapshot(tick: number): CredentialStateSnapshot;
    restoreSnapshot(snapshot: CredentialStateSnapshot): void;
}
