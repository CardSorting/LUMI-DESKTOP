/**
 * code-execution-tool-suite.ts
 *
 * Model tool surface for the Sandboxed Code Execution, Runbook Scripting & Programmatic Tool Calling Subsystem:
 * 30 specialized model tools for executing sandboxed code, evaluating scripts, programmatic tool calling,
 * DSL queries, swimlanes, dashboards, and reports (Phase 82 / ADR-034).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { CodeExecutionSupervisor } from "../../../agents/extensions/execution/code-execution-supervisor.js";
import { BroccoliExecutionSubstrate } from "../../../sessions/extensions/execution/broccoli-execution-substrate.js";
import { DeterministicCodeExecutor } from "./deterministic-code-executor.js";
export declare class CodeExecutionToolSuite {
    private readonly supervisor;
    private readonly substrate;
    private readonly executor;
    private readonly snapshotManager;
    constructor(supervisor?: CodeExecutionSupervisor, substrate?: BroccoliExecutionSubstrate, executor?: DeterministicCodeExecutor);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>, _cwd?: string): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
