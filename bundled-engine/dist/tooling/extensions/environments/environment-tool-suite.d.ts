import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import type { IBroccoliEnvironmentSubstrate, IEnvironmentSupervisorEngine } from "../../../core/contracts/environment.contracts.js";
/**
 * Model-Facing Tool Suite for Multi-Backend Execution Environments.
 */
export declare class EnvironmentToolSuite {
    private readonly supervisor;
    private readonly substrate;
    constructor(supervisor: IEnvironmentSupervisorEngine, substrate: IBroccoliEnvironmentSubstrate);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>): Promise<{
        success: boolean;
        result?: unknown;
        error?: string;
        executionTimeMs: number;
    }>;
}
