/**
 * file-safety-tool-suite.ts
 *
 * Model tool definitions exposing File Safety Mutation Guards & Sensitive Path Firewall to agents
 * (Phase 126 / ADR-102 / Target #59).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import type { FileSafetySupervisor } from "../../../agents/extensions/file_safety/file-safety-supervisor.js";
export declare class FileSafetyToolSuite {
    private readonly supervisor;
    constructor(supervisor: FileSafetySupervisor);
    getTools(): ToolDefinition[];
}
