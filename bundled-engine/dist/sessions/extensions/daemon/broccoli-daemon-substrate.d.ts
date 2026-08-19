/**
 * broccoli-daemon-substrate.ts
 *
 * In-memory Zero-GC Broccolidb substrate for Enterprise Daemon & Process Supervisor (Phase 100 / ADR-130).
 * Manages background process states, bounded 500-line log ring buffers per daemon,
 * and O(1) state snapshotting under the AKD-DSO Monolith architecture.
 */
import type { DaemonLogEntry, DaemonProcess, DaemonSubstrateSnapshot, DaemonSupervisorConfig } from "../../../core/contracts/daemon.contracts.js";
export declare class BroccoliDaemonSubstrate {
    private config;
    private readonly processes;
    private readonly logBuffers;
    private totalProcessesSpawned;
    getConfig(): DaemonSupervisorConfig;
    updateConfig(updates: Partial<DaemonSupervisorConfig>): DaemonSupervisorConfig;
    upsertProcess(proc: DaemonProcess): DaemonProcess;
    getProcess(processId: string): DaemonProcess | undefined;
    removeProcess(processId: string): boolean;
    listProcesses(): readonly DaemonProcess[];
    appendLog(processId: string, entry: DaemonLogEntry): void;
    getLogs(processId: string, limit?: number): readonly DaemonLogEntry[];
    clearLogs(processId: string): void;
    exportSnapshot(): DaemonSubstrateSnapshot;
    importSnapshot(snapshot: DaemonSubstrateSnapshot): void;
}
