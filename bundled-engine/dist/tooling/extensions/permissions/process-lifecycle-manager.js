/**
 * Pass 89: Process Lifecycle Manager
 * Ingests sub-process management and process tree lifecycle concepts from `packages/utils/src/procmgr.ts`.
 * Tracks spawned child processes and manages graceful/forced process termination.
 */
export class ProcessLifecycleManager {
    processes;
    constructor() {
        this.processes = new Map();
    }
    registerProcess(pid, name, command = "") {
        const handle = {
            pid,
            name,
            command,
            startedAt: Date.now(),
            active: true,
        };
        this.processes.set(pid, handle);
        return handle;
    }
    terminateProcess(pid) {
        const handle = this.processes.get(pid);
        if (!handle || !handle.active) {
            return false;
        }
        handle.active = false;
        return true;
    }
    getActiveProcesses() {
        return Array.from(this.processes.values()).filter((p) => p.active);
    }
    killAll() {
        let count = 0;
        for (const handle of this.processes.values()) {
            if (handle.active) {
                handle.active = false;
                count++;
            }
        }
        return count;
    }
}
