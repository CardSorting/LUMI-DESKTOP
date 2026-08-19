/**
 * process-supervisor-engine.ts
 *
 * Master Process Supervisor Engine.
 * Manages background subprocess lifecycles, PID tracking, PTY-style input streaming,
 * rolling ring buffer ingestion, watch pattern monitoring with strike rate-limits,
 * and deterministic teardown.
 */
import type { ProcessSpawnOptions, ProcessHandleDescriptor, ProcessPollResult } from "../../../core/contracts/process.contracts.js";
import { BroccoliProcessSubstrate } from "../../../sessions/extensions/process/broccoli-process-substrate.js";
import { ProcessSecuritySandbox } from "../../../tooling/extensions/process/process-security-sandbox.js";
export declare class ProcessSupervisorEngine {
    private readonly substrate;
    private readonly sandbox;
    private readonly childHandles;
    private readonly processWatchers;
    private readonly timeouts;
    constructor(substrate: BroccoliProcessSubstrate, sandbox: ProcessSecuritySandbox);
    /**
     * Spawns a background command and tracks its lifecycle.
     */
    spawnProcess(options: ProcessSpawnOptions): Promise<ProcessHandleDescriptor>;
    /**
     * Polls the current execution status and recent stdout/stderr output.
     */
    pollProcess(idOrTaskId: string, tailChars?: number): ProcessPollResult;
    /**
     * Sends text input to child process's stdin.
     */
    sendInput(idOrTaskId: string, input: string): boolean;
    /**
     * Sends termination signal to the process.
     */
    killProcess(idOrTaskId: string, signal?: NodeJS.Signals): boolean;
    /**
     * Waits for process completion up to timeoutMs.
     */
    waitForProcess(idOrTaskId: string, timeoutMs?: number): Promise<ProcessPollResult>;
    /**
     * Shuts down all active child processes (called during engine teardown to prevent zombies).
     */
    shutdownAll(): void;
    private evaluateWatchers;
    private clearProcessTimeout;
}
