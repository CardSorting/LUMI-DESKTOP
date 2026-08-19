/**
 * profile-tool-suite.ts
 *
 * Model tool surface for Persistent Multi-Profile Subsystem (Target #76 / ADR-119):
 * 30 specialized model tools for creating, updating, cloning, diffing, binding sessions,
 * blueprints, DSL search, swimlanes, dashboards, and reports.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { ProfileSupervisor } from "../../../agents/extensions/profiles/profile-supervisor.js";
export declare class ProfileToolSuite {
    private readonly supervisor;
    private readonly snapshotManager;
    constructor(supervisor: ProfileSupervisor);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>, _cwd?: string): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
