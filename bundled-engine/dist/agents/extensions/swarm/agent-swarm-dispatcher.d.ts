import type { LumiMonolith } from "../../../index.js";
import type { EngineTickResult } from "../../../core/contracts/agent.contracts.js";
import type { GameStateSnapshot } from "../../../core/contracts/session.contracts.js";
import { type AgentRefinement, type ResolvedDecision, type ConflictResolution } from "./convergence-engine.js";
import { BroccoliTaskDagScheduler } from "./broccoli-task-dag-scheduler.js";
import { BroccoliInterAgentMailbox } from "./broccolidb-inter-agent-mailbox.js";
import { BroccoliTaskCoordinator } from "./broccolidb-task-coordinator.js";
export interface SwarmLease {
    lockId: string;
    resourceKey: string;
    ownerId: string;
    expiresAt: number;
    fencingToken: string;
}
export interface SwarmSubagentTaskResult {
    taskId: string;
    childSessionId: string;
    parentSnapshot: GameStateSnapshot;
    tickResult: EngineTickResult;
    completedAt: number;
}
/**
 * AgentSwarmDispatcher & Swarm Mutex Lease Service.
 * Absorbed from packages/codemarie/src/core/swarm (Pass 11 / ADR-012).
 *
 * Spawns isolated subagent sessions via LumiMonolith.forkSession(), manages atomic fencing locks,
 * and synchronizes frame snapshots between parent and child engines.
 */
export declare class AgentSwarmDispatcher {
    private activeLocks;
    private lockCounter;
    private readonly convergenceEngine;
    readonly dagScheduler: BroccoliTaskDagScheduler;
    readonly mailbox: BroccoliInterAgentMailbox;
    readonly taskCoordinator: BroccoliTaskCoordinator;
    /**
     * Reconciles conflicting subagent refinement outputs using multi-role priority lattice consensus.
     */
    convergeSwarmOutputs(refinements: AgentRefinement[]): {
        decisions: ResolvedDecision[];
        resolvedConflicts: ConflictResolution[];
    };
    /**
     * Acquires a fencing lock for subagent workspace access.
     */
    acquireLock(resourceKey: string, ownerId: string, ttlMs?: number): SwarmLease;
    /**
     * Releases an active fencing lock.
     */
    releaseLock(resourceKey: string, lockId: string): boolean;
    /**
     * Delegates an isolated sub-task to a child LumiMonolith instance with snapshot sync.
     */
    delegateSubagentTask(taskPrompt: string, parentEngine: LumiMonolith, subagentId?: string): Promise<SwarmSubagentTaskResult>;
}
