/**
 * thread-context-tool-suite.ts
 *
 * Model tool surface for Async Context Propagation, Security Inheritance & Fail-Closed Approvals (Phase 133 / ADR-109 / Target #66):
 * 30 specialized model tools for spawning contexts, wrapping dispatches, requesting approvals,
 * evaluating security policies, DSL search, swimlanes, dashboards, and exporters.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { ThreadContextSupervisor } from "../../../agents/extensions/thread_context/thread-context-supervisor.js";
export declare class ThreadContextToolSuite {
    private readonly supervisor;
    private readonly snapshotManager;
    constructor(supervisor: ThreadContextSupervisor);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>, _cwd?: string): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
