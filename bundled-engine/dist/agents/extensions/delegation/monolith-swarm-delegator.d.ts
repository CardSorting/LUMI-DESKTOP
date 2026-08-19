import type { BatchDelegationResult, DelegationOutcome, ISwarmDelegator, SwarmBulkMutationResult, SwarmDslQueryFilter, SwarmGroupBy, SwarmGroupedLane, SwarmHealthAuditReport, SwarmMetricsReport, SwarmSortBy, SwarmSortDirection, SwarmTaskManifest, SwarmTaskStatus } from "../../../core/contracts/delegation.contracts.js";
import { SubagentLifecycleGuard } from "./subagent-lifecycle-guard.js";
import { SubagentBudgetGovernor } from "../../../sessions/extensions/delegation/subagent-budget-governor.js";
import { SubagentVfsBrancher } from "../../../sessions/extensions/delegation/subagent-vfs-brancher.js";
import { AnchoredWorktreeManager } from "../../../tooling/extensions/delegation/anchored-worktree-manager.js";
import { BroccoliSwarmSubstrate } from "../../../sessions/extensions/delegation/broccoli-swarm-substrate.js";
import type { SwarmDesktopNotificationDispatcher } from "../../../tooling/extensions/delegation/swarm-notification-dispatcher.js";
/**
 * MonolithSwarmDelegator.
 * Absorbed under ADR-015 (AKD-DSO Osmosis Paradigm).
 *
 * Orchestrates autonomous subagent task dispatch, concurrent batch swarm execution,
 * copy-on-write VFS branching, and result aggregation with frame-level budget enforcement
 * and reactive BroccoliDB persistence.
 */
export declare class MonolithSwarmDelegator implements ISwarmDelegator {
    private readonly lifecycleGuard;
    private readonly budgetGovernor;
    private readonly vfsBrancher;
    private readonly worktreeManager;
    private readonly substrate;
    private currentTick;
    constructor(lifecycleGuard?: SubagentLifecycleGuard, budgetGovernor?: SubagentBudgetGovernor, vfsBrancher?: SubagentVfsBrancher, worktreeManager?: AnchoredWorktreeManager, substrate?: BroccoliSwarmSubstrate);
    setCurrentTick(tick: number): void;
    getSubstrate(): BroccoliSwarmSubstrate;
    getNotificationDispatcher(): SwarmDesktopNotificationDispatcher;
    delegateTask(manifestInput: Omit<SwarmTaskManifest, "status" | "createdTick">): Promise<DelegationOutcome>;
    delegateBatch(tasks: readonly Omit<SwarmTaskManifest, "status" | "createdTick">[]): Promise<BatchDelegationResult>;
    getTaskStatus(taskId: string): SwarmTaskStatus | undefined;
    getTaskOutcome(taskId: string): DelegationOutcome | undefined;
    abortTask(taskId: string, reason: string): boolean;
    getRegisteredTaskCount(): number;
    listTasks(statusFilter?: SwarmTaskStatus): readonly SwarmTaskManifest[];
    getTask(taskId: string): SwarmTaskManifest | undefined;
    auditSwarmHealth(parentTaskId?: string): SwarmHealthAuditReport;
    getSwarmMetrics(): SwarmMetricsReport;
    getGroupedTasks(groupBy?: SwarmGroupBy, sortBy?: SwarmSortBy, direction?: SwarmSortDirection): readonly SwarmGroupedLane[];
    queryTasksDsl(query: SwarmDslQueryFilter | string): readonly SwarmTaskManifest[];
    bulkUpdateTasks(taskIds: readonly string[], updates: Partial<Pick<SwarmTaskManifest, "status" | "tags">>): SwarmBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    exportInteractiveHtmlView(parentTaskId?: string): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
}
