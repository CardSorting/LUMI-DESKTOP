/**
 * context-breakdown-tool-suite.ts
 *
 * Model tool definitions exposing Context Window Token Breakdown & Metering to agents
 * (Phase 127 / ADR-103 / Target #60).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import type { ContextBreakdownSupervisor } from "../../../agents/extensions/context_breakdown/context-breakdown-supervisor.js";
export declare class ContextBreakdownToolSuite {
    private readonly supervisor;
    constructor(supervisor: ContextBreakdownSupervisor);
    getTools(): ToolDefinition[];
}
