import type { EnvironmentSessionState, IBroccoliEnvironmentSubstrate } from "../../../core/contracts/environment.contracts.js";
/**
 * In-Memory Broccolidb Environment Substrate.
 *
 * Tracks active execution sessions, working directories, and execution counts
 * in zero-GC memory structures.
 */
export declare class BroccoliEnvironmentSubstrate implements IBroccoliEnvironmentSubstrate {
    private readonly sessions;
    private totalExecutions;
    getSession(sessionId: string): EnvironmentSessionState | undefined;
    saveSession(state: EnvironmentSessionState): void;
    listSessions(): readonly EnvironmentSessionState[];
    getExecutionCount(): number;
    incrementExecutionCount(): number;
    setExecutionCount(count: number): void;
    clear(): void;
}
