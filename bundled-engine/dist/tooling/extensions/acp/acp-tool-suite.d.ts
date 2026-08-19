/**
 * acp-tool-suite.ts
 *
 * Model tool surface for the Agent Client Protocol (ACP) Subsystem (Phase 99 / ADR-129).
 * Exposes 9 specialized model tools covering editor handshakes, multi-file changesets,
 * interactive diff review cards, command dispatch, and workspace state synchronization.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import type { IAcpPermissionGate } from "../../../core/contracts/acp.contracts.js";
import { AcpSupervisor } from "../../../agents/extensions/acp/acp-supervisor.js";
import { BroccoliAcpSubstrate } from "../../../sessions/extensions/acp/broccoli-acp-substrate.js";
export declare class AcpToolSuite {
    private readonly supervisor;
    private readonly substrate?;
    constructor(supervisorOrGate: AcpSupervisor | IAcpPermissionGate, substrate?: BroccoliAcpSubstrate);
    listTools(): readonly ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>, cwd?: string): Promise<{
        success: boolean;
        result?: unknown;
        error?: string;
    }>;
    getTools(): readonly ToolDefinition[];
}
