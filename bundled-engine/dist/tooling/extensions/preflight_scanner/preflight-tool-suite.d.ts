/**
 * preflight-tool-suite.ts
 *
 * Model tool surface for Deterministic Pre-Exec Security Scanner,
 * Supply-Chain Provenance Verification & Pre-Flight Threat Gate Subsystem (Phase 113 / ADR-089 / Target #79):
 * 30 specialized model tools for scanning shell commands, inspecting threats,
 * querying DSL, swimlanes, dashboards, and HTML/Markdown/CSV exports.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { PreflightScannerSupervisor } from "../../../agents/extensions/preflight_scanner/preflight-scanner-supervisor.js";
export declare class PreflightToolSuite {
    private readonly supervisor;
    private readonly snapshotManager;
    constructor(supervisor: PreflightScannerSupervisor);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
