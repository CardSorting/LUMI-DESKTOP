/**
 * identity-federation-tool-suite.ts
 *
 * Model tool surface for OAuth2 PKCE Identity Federation & Token Lease Vault (Phase 98 / ADR-052 / Target #69):
 * 30 specialized model tools for initiating PKCE flows, verifying device codes, managing token leases,
 * resolving tier entitlements, DSL search, swimlanes, dashboards, and exporters.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { IdentityFederationSupervisor } from "../../../agents/extensions/auth/identity-federation-supervisor.js";
export declare class IdentityFederationToolSuite {
    private readonly supervisor;
    private readonly snapshotManager;
    constructor(supervisor: IdentityFederationSupervisor);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>, _cwd?: string): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
