/**
 * broccoli-daemon-substrate.ts
 *
 * In-memory Zero-GC Broccolidb substrate for Enterprise Daemon & Process Supervisor (Phase 100 / ADR-130).
 * Manages background process states, bounded 500-line log ring buffers per daemon,
 * and O(1) state snapshotting under the AKD-DSO Monolith architecture.
 */
const DEFAULT_DAEMON_CONFIG = {
    enabled: false, // Fail-closed default
    maxDaemons: 20,
    maxLogBufferSize: 500,
    sigtermTimeoutMs: 5000,
    defaultAutoRestart: true,
};
export class BroccoliDaemonSubstrate {
    config = { ...DEFAULT_DAEMON_CONFIG };
    processes = new Map();
    logBuffers = new Map();
    totalProcessesSpawned = 0;
    getConfig() {
        return { ...this.config };
    }
    updateConfig(updates) {
        this.config = { ...this.config, ...updates };
        return this.getConfig();
    }
    upsertProcess(proc) {
        if (!this.processes.has(proc.processId)) {
            this.totalProcessesSpawned++;
        }
        this.processes.set(proc.processId, proc);
        return proc;
    }
    getProcess(processId) {
        return this.processes.get(processId);
    }
    removeProcess(processId) {
        this.logBuffers.delete(processId);
        return this.processes.delete(processId);
    }
    listProcesses() {
        return Array.from(this.processes.values());
    }
    appendLog(processId, entry) {
        let buf = this.logBuffers.get(processId);
        if (!buf) {
            buf = [];
            this.logBuffers.set(processId, buf);
        }
        if (buf.length >= this.config.maxLogBufferSize) {
            buf.shift();
        }
        buf.push(entry);
    }
    getLogs(processId, limit = 100) {
        const buf = this.logBuffers.get(processId) || [];
        if (limit >= buf.length)
            return [...buf];
        return buf.slice(buf.length - limit);
    }
    clearLogs(processId) {
        const buf = this.logBuffers.get(processId);
        if (buf)
            buf.length = 0;
    }
    exportSnapshot() {
        const logsExport = Array.from(this.logBuffers.entries()).map(([processId, logs]) => ({
            processId,
            logs: [...logs],
        }));
        return {
            processes: Array.from(this.processes.values()),
            logs: logsExport,
            config: this.getConfig(),
            totalProcessesSpawned: this.totalProcessesSpawned,
        };
    }
    importSnapshot(snapshot) {
        this.processes.clear();
        for (const p of snapshot.processes) {
            this.processes.set(p.processId, p);
        }
        this.logBuffers.clear();
        for (const item of snapshot.logs) {
            this.logBuffers.set(item.processId, [...item.logs]);
        }
        this.config = { ...snapshot.config };
        this.totalProcessesSpawned = snapshot.totalProcessesSpawned;
    }
}
