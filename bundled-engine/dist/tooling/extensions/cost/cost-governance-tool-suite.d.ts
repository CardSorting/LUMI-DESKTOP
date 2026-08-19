/**
 * cost-governance-tool-suite.ts
 *
 * Model tool suite exposing cost estimation, token accounting, and budget governance:
 * 30 specialized model tools for pre-flight budgeting, tier registration, burn rate analytics,
 * SLA health audits, swimlanes, DSL query, snapshots, and interactive exports (Phase 90 / ADR-042).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { CostGovernanceSupervisor } from "../../../agents/extensions/cost/cost-governance-supervisor.js";
import { BroccoliCostSubstrate } from "../../../sessions/extensions/cost/broccoli-cost-substrate.js";
import { DeterministicCostGovernor } from "./deterministic-cost-governor.js";
export declare class CostGovernanceToolSuite {
    private readonly supervisor;
    private readonly substrate;
    private readonly governor;
    private readonly snapshotManager;
    constructor(supervisor?: CostGovernanceSupervisor, substrate?: BroccoliCostSubstrate, governor?: DeterministicCostGovernor);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>, _cwd?: string): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
