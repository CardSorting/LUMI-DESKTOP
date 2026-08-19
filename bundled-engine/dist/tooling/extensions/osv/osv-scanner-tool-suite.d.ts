/**
 * osv-scanner-tool-suite.ts
 *
 * Model tool surface for Deterministic OSV Malware Scanner,
 * Package Ecosystem Firewall & Supply-Chain Advisory Subsystem (Phase 128 / ADR-104 / Target #81):
 * 30 specialized model tools for scanning packages, checking shell commands,
 * querying DSL, swimlanes, dashboards, and HTML/Markdown/CSV exports.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { OsvScannerSupervisor } from "../../../agents/extensions/osv/osv-scanner-supervisor.js";
export declare class OsvScannerToolSuite {
    private readonly supervisor;
    private readonly snapshotManager;
    constructor(supervisor: OsvScannerSupervisor);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
