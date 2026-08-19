import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import type { ICdpSupervisor } from "../../../core/contracts/cdp.contracts.js";
/**
 * Model-facing tool suite for deterministic browser interaction & CDP operations.
 */
export declare class CdpToolSuite {
    private supervisor;
    constructor(supervisor: ICdpSupervisor);
    setSupervisor(supervisor: ICdpSupervisor): void;
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>): Promise<{
        success: boolean;
        data?: unknown;
        error?: string;
    }>;
}
