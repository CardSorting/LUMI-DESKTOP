/**
 * checkpoint-kernel-tool-suite.ts
 *
 * Model tool surface for Content-Addressable Blob Store & Checkpoint Kernel:
 * 30 specialized model tools for immutable Merkle checkpoints, rollbacks, CAS inspections,
 * 256-shard partitioning, Bloom probes, cherry-picking, reverts, bisecting, line blaming,
 * rebasing, squashing, Git bundle import/export, and interactive exports (Phase 87 / ADR-039).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { CheckpointKernelSupervisor } from "../../../agents/extensions/checkpoint/checkpoint-kernel-supervisor.js";
import { BroccoliCheckpointSubstrate } from "../../../sessions/extensions/checkpoint/broccoli-checkpoint-substrate.js";
import { DeterministicCasStore } from "./deterministic-cas-store.js";
export declare class CheckpointKernelToolSuite {
    private readonly supervisor;
    private readonly substrate;
    private readonly store;
    private readonly snapshotManager;
    constructor(supervisor?: CheckpointKernelSupervisor, substrate?: BroccoliCheckpointSubstrate, store?: DeterministicCasStore);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>, _cwd?: string): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
