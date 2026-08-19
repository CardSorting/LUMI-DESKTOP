/**
 * diagnostic-doctor-tool-suite.ts
 *
 * Model tool surface for System Diagnostics, Health Checks & Session Salvage (Phase 97 / ADR-049 / Target #68):
 * 30 specialized model tools for running system diagnostics, checking individual subsystems,
 * salvaging broken sessions, repairing corrupt turns, DSL search, swimlanes, dashboards, and exporters.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { DiagnosticDoctorSupervisor } from "../../../agents/extensions/doctor/diagnostic-doctor-supervisor.js";
export declare class DiagnosticDoctorToolSuite {
    private readonly supervisor;
    private readonly snapshotManager;
    constructor(supervisor: DiagnosticDoctorSupervisor);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>, _cwd?: string): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
