/**
 * computer-use-tool-suite.ts
 *
 * Model tool surface for the Computer Use, Virtual Display & OS Automation Subsystem:
 * 30 specialized model tools for executing virtual display actions, Set-of-Marks inspection,
 * DSL queries, swimlanes, dashboards, and reports (Phase 88 / ADR-040).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { ComputerUseSupervisor } from "../../../agents/extensions/computer-use/computer-use-supervisor.js";
import { BroccoliDisplaySubstrate } from "../../../sessions/extensions/computer-use/broccoli-display-substrate.js";
import { DeterministicDisplayDriver } from "./deterministic-display-driver.js";
export declare class ComputerUseToolSuite {
    private readonly supervisor;
    private readonly substrate;
    private readonly driver;
    private readonly snapshotManager;
    constructor(supervisor?: ComputerUseSupervisor, substrate?: BroccoliDisplaySubstrate, driver?: DeterministicDisplayDriver);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>, _cwd?: string): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
