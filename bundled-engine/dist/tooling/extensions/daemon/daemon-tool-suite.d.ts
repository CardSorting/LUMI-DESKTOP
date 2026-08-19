/**
 * daemon-tool-suite.ts
 *
 * Model tool surface for Enterprise Daemon & Process Supervisor (Phase 100 / ADR-130).
 * Exposes 9 specialized model tools covering background process spawning, termination,
 * live process matrix dashboards, log tailing, health probes, and crash recovery watchdogs.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { DaemonSupervisor } from "../../../agents/extensions/daemon/daemon-supervisor.js";
export declare class DaemonToolSuite {
    private readonly supervisor;
    constructor(supervisor: DaemonSupervisor);
    getTools(): readonly ToolDefinition[];
}
