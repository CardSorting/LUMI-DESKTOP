/**
 * deadline-supervisor.ts
 *
 * Master supervisor coordinating unified deadlines, bounded wall-clock execution,
 * global Emergency Stop (ESTOP) lifecycle, and new work gating (Phase 125 / ADR-101 / Target #58).
 */
export class DeadlineSupervisor {
    substrate;
    engine;
    constructor(substrate, engine) {
        this.substrate = substrate;
        this.engine = engine;
    }
    configure(config) {
        this.substrate.setConfig(config);
    }
    getConfig() {
        return this.substrate.getConfig();
    }
    /**
     * Evaluates if new work is permitted or blocked by active ESTOP.
     */
    canStartNewWork(baseDir) {
        const config = this.substrate.getConfig();
        if (!config.enforceEstopOnNewWork) {
            return { allowed: true };
        }
        const state = this.getEstopState(baseDir);
        if (state.engaged) {
            this.substrate.recordEstopRejection();
            return {
                allowed: false,
                reason: `LUMI is currently paused (ESTOP engaged): ${state.reason || "Emergency Stop"}`,
            };
        }
        return { allowed: true };
    }
    /**
     * Executes a task within a strict bounded deadline lease.
     */
    async runBounded(fn, timeoutMs, baseDir) {
        // 1. Check if new work is blocked by ESTOP
        const workCheck = this.canStartNewWork(baseDir);
        if (!workCheck.allowed) {
            return {
                success: false,
                error: workCheck.reason,
                durationMs: 0,
                outcome: "estopped",
                timedOut: false,
            };
        }
        const config = this.substrate.getConfig();
        const resolvedTimeout = this.engine.resolveTimeout(timeoutMs, config.defaultTimeoutMs);
        this.substrate.recordExecutionStart();
        const result = await this.engine.runBoundedAsync(fn, resolvedTimeout);
        this.substrate.recordExecutionEnd(result.timedOut);
        return result;
    }
    /**
     * Engages global Emergency Stop across memory and optional filesystem sentinel.
     */
    engageEstop(reason, engagedBy = "operator", baseDir) {
        const config = this.substrate.getConfig();
        this.substrate.setEstop(true, reason, engagedBy);
        if (baseDir) {
            this.engine.writeFsSentinel(baseDir, true, reason, config.sentinelFilename);
        }
        return this.substrate.getEstopState();
    }
    /**
     * Lifts global Emergency Stop.
     */
    disengageEstop(baseDir) {
        const config = this.substrate.getConfig();
        this.substrate.setEstop(false);
        if (baseDir) {
            this.engine.writeFsSentinel(baseDir, false, undefined, config.sentinelFilename);
        }
        return true;
    }
    /**
     * Retrieves active ESTOP state (merging in-memory and filesystem sentinel).
     */
    getEstopState(baseDir) {
        const memState = this.substrate.getEstopState();
        if (memState.engaged) {
            return memState;
        }
        if (baseDir) {
            const config = this.substrate.getConfig();
            const fsState = this.engine.checkFsSentinel(baseDir, config.sentinelFilename);
            if (fsState.engaged) {
                this.substrate.setEstop(true, fsState.reason, fsState.engagedBy);
                return fsState;
            }
        }
        return memState;
    }
    isEstopEngaged(baseDir) {
        return this.getEstopState(baseDir).engaged;
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    clear() {
        this.substrate.clear();
    }
}
