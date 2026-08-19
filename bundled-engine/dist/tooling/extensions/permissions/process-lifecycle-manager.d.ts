export interface ProcessHandle {
    pid: number;
    name: string;
    command: string;
    startedAt: number;
    active: boolean;
}
/**
 * Pass 89: Process Lifecycle Manager
 * Ingests sub-process management and process tree lifecycle concepts from `packages/utils/src/procmgr.ts`.
 * Tracks spawned child processes and manages graceful/forced process termination.
 */
export declare class ProcessLifecycleManager {
    private processes;
    constructor();
    registerProcess(pid: number, name: string, command?: string): ProcessHandle;
    terminateProcess(pid: number): boolean;
    getActiveProcesses(): readonly ProcessHandle[];
    killAll(): number;
}
