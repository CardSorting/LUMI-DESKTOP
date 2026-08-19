/**
 * session-archive-tool-suite.ts
 *
 * Model tool surface for Session Archive, Cold Storage & Multi-Format Exporter (Phase 99 / ADR-053 / Target #70):
 * 30 specialized model tools for exporting sessions (Markdown, HTML, JSONL, Binary),
 * retrieving manifests, validating checksums, DSL search, swimlanes, dashboards, and exporters.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { SessionArchiveSupervisor } from "../../../agents/extensions/archive/session-archive-supervisor.js";
export declare class SessionArchiveToolSuite {
    private readonly supervisor;
    private readonly snapshotManager;
    constructor(supervisor: SessionArchiveSupervisor);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>, _cwd?: string): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
