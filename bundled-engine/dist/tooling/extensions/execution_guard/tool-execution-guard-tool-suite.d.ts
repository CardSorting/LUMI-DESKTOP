/**
 * tool-execution-guard-tool-suite.ts
 *
 * Model tool suite exposing 30 specialized tools for tool batch execution segmentation,
 * loop firewall inspection, BroccoliDB query DSL, snapshot time-travel, and telemetry (Phase 94 / ADR-046 / Phase 130 / ADR-106 / Target #85).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { ToolExecutionGuardSupervisor } from "../../../agents/extensions/execution_guard/tool-execution-guard-supervisor.js";
export declare class ToolExecutionGuardToolSuite {
    private supervisor;
    constructor(supervisor: ToolExecutionGuardSupervisor);
    getTools(): ToolDefinition[];
}
