import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import type { IBroccoliFaultSubstrate, IFaultRecoverySupervisor } from "../../../core/contracts/fault.contracts.js";
/**
 * Model-Facing Tool Suite for Fault Diagnostics & Provider Health.
 */
export declare class FaultDiagnosticToolSuite {
    private readonly supervisor;
    private readonly substrate;
    constructor(supervisor: IFaultRecoverySupervisor, substrate: IBroccoliFaultSubstrate);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>): Promise<{
        success: boolean;
        result?: unknown;
        error?: string;
        executionTimeMs: number;
    }>;
}
