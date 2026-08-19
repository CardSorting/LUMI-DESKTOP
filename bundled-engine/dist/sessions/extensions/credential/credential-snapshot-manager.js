/**
 * Frame-perfect binary snapshot and rollback manager for credential pools.
 */
export class CredentialSnapshotManager {
    substrate;
    currentStrategy = "least_utilized";
    totalRotations = 0;
    constructor(substrate) {
        this.substrate = substrate;
    }
    setSubstrate(substrate) {
        this.substrate = substrate;
    }
    setStrategy(strategy) {
        this.currentStrategy = strategy;
    }
    createSnapshot(tick) {
        const accounts = this.substrate.listAccounts();
        return {
            accounts: accounts.map((a) => ({
                ...a,
                tokenBucket: { ...a.tokenBucket },
            })),
            strategy: this.currentStrategy,
            totalRotations: this.totalRotations,
            snapshotTick: tick,
        };
    }
    restoreSnapshot(snapshot) {
        this.substrate.clear();
        for (const acc of snapshot.accounts) {
            this.substrate.addAccount({
                ...acc,
                tokenBucket: { ...acc.tokenBucket },
            });
        }
        this.currentStrategy = snapshot.strategy;
        this.totalRotations = snapshot.totalRotations;
    }
}
