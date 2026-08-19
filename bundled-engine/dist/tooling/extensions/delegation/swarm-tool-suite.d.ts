import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import type { ISwarmDelegator } from "../../../core/contracts/delegation.contracts.js";
import { AnchoredWorktreeManager } from "./anchored-worktree-manager.js";
/**
 * SwarmToolSuite.
 * Absorbed under ADR-015 (AKD-DSO Osmosis Paradigm).
 *
 * Model tool suite exposing single-task delegation, parallel swarm batching,
 * isolated git worktrees, DAG visualization, SLA health diagnostics, and state rewind.
 */
export declare class SwarmToolSuite {
    private delegator;
    private readonly worktreeManager;
    private readonly snapshotManager;
    constructor(delegator?: ISwarmDelegator, worktreeManager?: AnchoredWorktreeManager);
    setDelegator(delegator: ISwarmDelegator): void;
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>, _cwd?: string): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
