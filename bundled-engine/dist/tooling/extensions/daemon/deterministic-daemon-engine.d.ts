/**
 * deterministic-daemon-engine.ts
 *
 * Deterministic process calculation engine for Daemon Supervisor (Phase 100 / ADR-130).
 * Compiles ASCII process matrix dashboards, formats colorized terminal log tails,
 * and performs liveness probe evaluation.
 */
import type { DaemonHealthProbe, DaemonLogEntry, DaemonProcess, DaemonProcessDashboardCard } from "../../../core/contracts/daemon.contracts.js";
export declare class DeterministicDaemonEngine {
    /**
     * Strips ANSI terminal escape color codes for clean visual display.
     */
    stripAnsiCodes(text: string): string;
    /**
     * Compiles an approachable visual ASCII process matrix dashboard mirroring Docker Desktop / PM2.
     */
    renderProcessDashboard(processes: readonly DaemonProcess[]): DaemonProcessDashboardCard;
    /**
     * Formats log buffer entries into a clean monospace terminal card.
     */
    formatTailLogs(logs: readonly DaemonLogEntry[], processName?: string): string;
    /**
     * Deterministic simulation/evaluation of HTTP/TCP health probe.
     */
    evaluateLiveness(probe: DaemonHealthProbe): {
        isAlive: boolean;
        latencyMs: number;
        status: "PASS" | "FAIL";
    };
}
