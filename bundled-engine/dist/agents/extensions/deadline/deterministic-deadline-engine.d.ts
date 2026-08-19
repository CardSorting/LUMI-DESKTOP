/**
 * deterministic-deadline-engine.ts
 *
 * Pure TypeScript Unified Deadline Engine, Bounded Wall-Clock Execution & Process Tree Termination
 * (Phase 125 / ADR-101 / Target #58).
 */
import type { BoundedResult, EstopState } from "../../../core/contracts/deadline.contracts.js";
export declare class DeterministicDeadlineEngine {
    /**
     * Resolves timeout with default fallbacks and strict bounds clamping.
     */
    resolveTimeout(configuredTimeoutMs?: number, fallbackTimeoutMs?: number): number;
    /**
     * Clamps timeout value to platform-safe interval [1ms, MAX_SAFE_TIMEOUT_MS].
     */
    clampTimeout(timeoutMs: number): number;
    /**
     * Executes an asynchronous task bounded by a strict wall-clock timeout.
     * If timeout expires, rejects immediately without waiting for stalled promises.
     */
    runBoundedAsync<T>(fn: () => Promise<T>, timeoutMs: number): Promise<BoundedResult<T>>;
    /**
     * Inspects filesystem sentinel file for external ESTOP engagement.
     */
    checkFsSentinel(baseDir: string, sentinelFilename?: string): EstopState;
    /**
     * Creates or removes the filesystem ESTOP sentinel.
     */
    writeFsSentinel(baseDir: string, engaged: boolean, reason?: string, sentinelFilename?: string): boolean;
}
