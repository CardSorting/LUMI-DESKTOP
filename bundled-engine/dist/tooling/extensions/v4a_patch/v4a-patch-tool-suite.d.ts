/**
 * v4a-patch-tool-suite.ts
 *
 * Model tool definitions exposing V4A Multi-File Patch Parser & Working Diff to agents
 * (Phase 119 / ADR-095 / Target #52).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import type { V4aPatchSupervisor } from "../../../agents/extensions/v4a_patch/v4a-patch-supervisor.js";
export declare class V4aPatchToolSuite {
    private readonly supervisor;
    private readonly vfsStorage;
    constructor(supervisor: V4aPatchSupervisor);
    getTools(): ToolDefinition[];
}
