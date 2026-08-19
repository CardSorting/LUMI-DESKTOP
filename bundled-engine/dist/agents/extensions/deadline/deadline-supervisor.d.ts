/**
 * deadline-supervisor.ts
 *
 * Master supervisor coordinating unified deadlines, bounded wall-clock execution,
 * global Emergency Stop (ESTOP) lifecycle, and new work gating (Phase 125 / ADR-101 / Target #58).
 */
import type { BroccoliDeadlineSubstrate } from "../../../sessions/extensions/deadline/broccoli-deadline-substrate.js";
import type { DeterministicDeadlineEngine } from "./deterministic-deadline-engine.js";
import type { BoundedResult, DeadlineConfig, DeadlineMetrics, EstopState } from "../../../core/contracts/deadline.contracts.js";
export declare class DeadlineSupervisor {
    private readonly substrate;
    private readonly engine;
    constructor(substrate: BroccoliDeadlineSubstrate, engine: DeterministicDeadlineEngine);
    configure(config: Partial<DeadlineConfig>): void;
    getConfig(): DeadlineConfig;
    /**
     * Evaluates if new work is permitted or blocked by active ESTOP.
     */
    canStartNewWork(baseDir?: string): {
        allowed: boolean;
        reason?: string;
    };
    /**
     * Executes a task within a strict bounded deadline lease.
     */
    runBounded<T>(fn: () => Promise<T>, timeoutMs?: number, baseDir?: string): Promise<BoundedResult<T>>;
    /**
     * Engages global Emergency Stop across memory and optional filesystem sentinel.
     */
    engageEstop(reason?: string, engagedBy?: string, baseDir?: string): EstopState;
    /**
     * Lifts global Emergency Stop.
     */
    disengageEstop(baseDir?: string): boolean;
    /**
     * Retrieves active ESTOP state (merging in-memory and filesystem sentinel).
     */
    getEstopState(baseDir?: string): EstopState;
    isEstopEngaged(baseDir?: string): boolean;
    getMetrics(): DeadlineMetrics;
    clear(): void;
}
