/**
 * deadline-tool-suite.ts
 *
 * Model tool surface for Unified Deadline, Bounded Wall-Clock Execution & Emergency Stop Governance
 * (Phase 125 / ADR-101 / Target #58).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { DeadlineSupervisor } from "../../../agents/extensions/deadline/deadline-supervisor.js";
import { BroccoliDeadlineSubstrate } from "../../../sessions/extensions/deadline/broccoli-deadline-substrate.js";
import { DeterministicDeadlineEngine } from "../../../agents/extensions/deadline/deterministic-deadline-engine.js";
export declare class DeadlineToolSuite {
    private readonly supervisor;
    private readonly substrate;
    private readonly engine;
    private readonly snapshotManager;
    constructor(supervisor?: DeadlineSupervisor, substrate?: BroccoliDeadlineSubstrate, engine?: DeterministicDeadlineEngine);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>, _cwd?: string): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
