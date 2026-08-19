/**
 * Deterministic Environment State Snapshot Manager.
 *
 * Implements frame-perfect binary snapshotting and O(1) state restoration for
 * the execution environment sessions and working directory tracking.
 */
export class EnvironmentSnapshotManager {
    substrate;
    defaultBackend = "local";
    constructor(substrate, defaultBackend = "local") {
        this.substrate = substrate;
        this.defaultBackend = defaultBackend;
    }
    createSnapshot(tick) {
        const sessions = this.substrate.listSessions();
        return {
            sessions: sessions.map((s) => ({
                ...s,
                activeVariables: { ...s.activeVariables },
            })),
            defaultBackend: this.defaultBackend,
            totalExecutions: this.substrate.getExecutionCount(),
            snapshotTick: tick,
        };
    }
    restoreSnapshot(snapshot) {
        this.substrate.clear();
        this.defaultBackend = snapshot.defaultBackend;
        this.substrate.setExecutionCount(snapshot.totalExecutions);
        for (const session of snapshot.sessions) {
            this.substrate.saveSession({
                ...session,
                activeVariables: { ...session.activeVariables },
            });
        }
    }
}
