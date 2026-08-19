/**
 * broccoli-goal-substrate.ts
 *
 * In-Memory & BroccoliDB Table-backed substrate for Persistent Session Goals,
 * Milestone DAGs, Quality Gates, Trajectories, Notifications, and Multi-Agent Swarm Coordination (ADR-117).
 */
import type { GoalArchiveResult, GoalBulkMutationResult, GoalBurnupForecast, GoalCloneOptions, GoalDslQueryFilter, GoalGroupBy, GoalGroupedLane, GoalHealthAuditReport, GoalHierarchyReport, GoalMilestone, GoalMilestoneRollbackResult, GoalNotificationPreferences, GoalQueryFilter, GoalRetroSummary, GoalRiskDiagnosis, GoalSortBy, GoalSortDirection, GoalState, GoalStateSnapshot, GoalStepEvent, GoalSwarmBalanceResult, GoalSwarmHandoffResult, GoalVelocityMetrics } from "../../../core/contracts/goal.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
import { GoalDesktopNotificationDispatcher } from "../../../tooling/extensions/goals/goal-notification-dispatcher.js";
export declare class BroccoliGoalSubstrate {
    private readonly goals;
    private readonly completedGoalsArchive;
    private readonly notificationDispatcher;
    private readonly undoStack;
    private readonly redoStack;
    private totalInvocations;
    private totalCompletedGoals;
    private totalGatesEvaluated;
    private totalRemediationsTriggered;
    private lastUpdatedMs;
    private static readonly MAX_ARCHIVE;
    private static readonly MAX_TRAJECTORY;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private sessionsTable?;
    private milestonesTable?;
    private gatesTable?;
    private retrosTable?;
    private notifsTable?;
    constructor(dbKernel?: IBroccoliDatabaseKernel, notificationPreferences?: Partial<GoalNotificationPreferences>);
    private initBroccoliDbTables;
    getNotificationDispatcher(): GoalDesktopNotificationDispatcher;
    /**
     * Evaluates milestone dependency DAG and updates blocked/pending statuses.
     */
    resolveMilestoneDAG(milestones: GoalMilestone[]): void;
    setGoal(state: GoalState): void;
    getGoal(sessionId: string): GoalState | null;
    deleteGoal(sessionId: string): boolean;
    listGoals(filter?: GoalQueryFilter): GoalState[];
    listActiveGoals(): GoalState[];
    /**
     * Groups goals into structured lanes for Kanban-style or multi-column inspection.
     */
    getGroupedGoals(groupBy?: GoalGroupBy, sortBy?: GoalSortBy, sortDir?: GoalSortDirection, filter?: GoalQueryFilter): readonly GoalGroupedLane[];
    /**
     * Resolves parent-child goal hierarchy tree.
     */
    getGoalWithHierarchy(sessionId: string): GoalHierarchyReport | null;
    /**
     * Evaluates overall goal velocity, turn utilization, and quality gate pass rates.
     */
    getVelocityMetrics(): GoalVelocityMetrics;
    /**
     * Bulk updates multiple goal sessions atomically.
     */
    bulkUpdateGoals(sessionIds: readonly string[], mutation: Partial<GoalState>): GoalBulkMutationResult;
    /**
     * Undoes the last mutation on a goal session.
     */
    undo(sessionId: string): {
        success: boolean;
        restoredGoal?: GoalState;
        error?: string;
    };
    /**
     * Redoes the last undone mutation on a goal session.
     */
    redo(sessionId: string): {
        success: boolean;
        restoredGoal?: GoalState;
        error?: string;
    };
    /**
     * Toggles completion status of a checklist subtask within a milestone.
     */
    toggleMilestoneChecklist(sessionId: string, milestoneId: string, checkId: string, done?: boolean): boolean;
    /**
     * Adjusts milestone progress percent by delta (+/- percent).
     */
    adjustMilestoneProgress(sessionId: string, milestoneId: string, deltaPercent: number): boolean;
    /**
     * Toggles or sets blocked status of a milestone.
     */
    setMilestoneBlocked(sessionId: string, milestoneId: string, blocked: boolean, reason?: string): boolean;
    /**
     * Distributes uncompleted milestones across worker session IDs evenly.
     */
    autoAssignSwarm(parentSessionId: string, workerSessionIds: readonly string[]): GoalSwarmBalanceResult;
    /**
     * Hands off a milestone from one worker agent session to another within a parent goal swarm.
     */
    handOffMilestone(parentSessionId: string, milestoneId: string, targetWorkerSessionId: string, contextPayload?: Record<string, unknown>): GoalSwarmHandoffResult;
    /**
     * Archives all completed goals older than cutoffMs.
     */
    archiveCompletedGoals(cutoffMs?: number): GoalArchiveResult;
    /**
     * Clones a goal session into a target session ID.
     */
    cloneGoal(sourceSessionId: string, targetSessionId: string, options?: GoalCloneOptions): GoalState | null;
    /**
     * Evaluates turn velocity, pacing against maxTurns budget, quality gate pass rates, and computes SLA health status.
     */
    auditGoalHealth(sessionId: string): GoalHealthAuditReport | null;
    /**
     * Diagnoses root-cause failure risks, blast radius in DAG, and outputs immediate remediation actions.
     */
    diagnoseGoalRisks(sessionId: string): GoalRiskDiagnosis | null;
    /**
     * Attaches or updates tags on a goal or specific milestone.
     */
    tagGoalOrMilestone(sessionId: string, tags: string[], milestoneId?: string): boolean;
    /**
     * Sets target completion deadline timestamp for goal or milestone.
     */
    setGoalDeadline(sessionId: string, deadlineMs: number, milestoneId?: string): boolean;
    /**
     * Reverts a milestone to pending or in_progress, setting downstream dependents to blocked and recalculating progress.
     */
    revertMilestone(sessionId: string, milestoneId: string, reason?: string): GoalMilestoneRollbackResult;
    /**
     * Computes velocity burnup curve, historical turn checkpoints, and projected turn completion forecast.
     */
    getBurnupForecast(sessionId: string): GoalBurnupForecast | null;
    /**
     * Evaluates natural DSL search filter queries against goals.
     */
    queryGoalsDsl(dslFilter: GoalDslQueryFilter): GoalState[];
    recordStepEvent(sessionId: string, event: GoalStepEvent): void;
    linkChildGoal(parentSessionId: string, childSessionId: string): void;
    archiveGoal(summary: GoalRetroSummary): void;
    getArchive(): readonly GoalRetroSummary[];
    recordInvocation(): void;
    recordCompletion(): void;
    recordGateEvaluation(): void;
    recordRemediation(): void;
    getMetrics(): {
        totalInvocations: number;
        totalCompletedGoals: number;
        totalGatesEvaluated: number;
        totalRemediationsTriggered: number;
        activeGoalsCount: number;
        archivedGoalsCount: number;
        lastUpdatedMs: number;
    };
    createStateSnapshot(): GoalStateSnapshot;
    restoreStateSnapshot(snapshot: GoalStateSnapshot): void;
    clear(): void;
    /**
     * Exports a single goal session into GitHub-flavored Markdown.
     */
    exportMarkdown(sessionId?: string): string;
    /**
     * Exports all active goals to CSV format.
     */
    exportCsv(): string;
    /**
     * Exports structured JSON snapshot of a goal.
     */
    exportJson(sessionId?: string): string;
    /**
     * Exports an interactive Single-Page Linear/Notion-inspired HTML Web Application for Goals (ADR-117).
     */
    exportInteractiveHtmlView(sessionId?: string): string;
}
