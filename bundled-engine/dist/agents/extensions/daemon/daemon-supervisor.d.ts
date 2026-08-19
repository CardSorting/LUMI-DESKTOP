/**
 * daemon-supervisor.ts
 *
 * Supervisor orchestrator for Enterprise Daemon & Process Supervisor (Phase 100 / ADR-130).
 * Governs background daemon lifecycle, SIGTERM/SIGKILL cascades, bounded log ring buffers,
 * health check probes, and crash recovery watchdogs.
 */
import type { DaemonHealthMatrix, DaemonHealthProbe, DaemonLogEntry, DaemonProcess, DaemonProcessDashboardCard, DaemonSupervisorConfig, DaemonWatchdogPolicy } from "../../../core/contracts/daemon.contracts.js";
import { BroccoliDaemonSubstrate } from "../../../sessions/extensions/daemon/broccoli-daemon-substrate.js";
import { DeterministicDaemonEngine } from "../../../tooling/extensions/daemon/deterministic-daemon-engine.js";
export declare class DaemonSupervisor {
    private readonly substrate;
    private readonly engine;
    private nextPid;
    constructor(substrate: BroccoliDaemonSubstrate, engine: DeterministicDaemonEngine);
    isSkillEnabled(): boolean;
    getConfig(): DaemonSupervisorConfig;
    updateConfig(updates: Partial<DaemonSupervisorConfig>): DaemonSupervisorConfig;
    /**
     * Spawns and tracks a new background daemon process.
     */
    spawnProcess(name: string, command: string, cwd?: string, port?: number, watchdog?: Partial<DaemonWatchdogPolicy>, probe?: Partial<DaemonHealthProbe>): {
        success: boolean;
        process?: DaemonProcess;
        error?: string;
    };
    /**
     * Gracefully terminates a running daemon process.
     */
    terminateProcess(processId: string, force?: boolean): {
        success: boolean;
        process?: DaemonProcess;
        error?: string;
    };
    /**
     * Restarts a daemon process.
     */
    restartProcess(processId: string): {
        success: boolean;
        process?: DaemonProcess;
        error?: string;
    };
    /**
     * Tails logs from a daemon process.
     */
    tailLogs(processId: string, lines?: number): {
        formattedLogs: string;
        rawLogs: readonly DaemonLogEntry[];
    };
    /**
     * Appends log output lines to a daemon's ring buffer.
     */
    appendOutput(processId: string, stream: "stdout" | "stderr", line: string): void;
    /**
     * Renders the visual ASCII process matrix dashboard.
     */
    inspectProcessDashboard(): DaemonProcessDashboardCard;
    /**
     * Runs health probe check for a process.
     */
    probeHealth(processId: string): {
        success: boolean;
        status: "PASS" | "FAIL";
        latencyMs: number;
        error?: string;
    };
    getProcess(processId: string): DaemonProcess | undefined;
    listProcesses(): readonly DaemonProcess[];
    inspectHealth(): DaemonHealthMatrix;
}
