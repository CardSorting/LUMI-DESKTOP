/**
 * Goal Supervisor coordinating Goal Lifecycle, Quality Gates, Milestone DAGs, Diffing & Slash Command UX
 * Reference: hermes-agent-main/hermes_cli/goals.py, hermes_cli/loops.py
 * Subsystem: Target #74 / ADR-117
 */
import type { GoalArchiveResult, GoalBulkMutationResult, GoalBurnupForecast, GoalCategory, GoalCloneOptions, GoalContract, GoalDecompositionResult, GoalDiffResult, GoalDslQueryFilter, GoalEvaluationResult, GoalGate, GoalGatePolicy, GoalGroupBy, GoalGroupedLane, GoalHealthAuditReport, GoalHierarchyReport, GoalMilestone, GoalMilestoneRollbackResult, GoalQueryFilter, GoalRetroSummary, GoalRiskDiagnosis, GoalSortBy, GoalSortDirection, GoalState, GoalStepEvent, GoalSwarmBalanceResult, GoalSwarmHandoffResult, GoalTemplate, GoalVelocityMetrics, GoalWatchdogReport } from "../../../core/contracts/goal.contracts.js";
import { BroccoliGoalSubstrate } from "../../../sessions/extensions/goals/broccoli-goal-substrate.js";
import { DeterministicGoalEngine } from "./deterministic-goal-engine.js";
export declare class GoalSupervisor {
    private readonly substrate;
    private readonly engine;
    constructor(substrate: BroccoliGoalSubstrate, engine: DeterministicGoalEngine);
    setGoal(sessionId: string, rawText: string, options?: {
        maxTurns?: number;
        contract?: GoalContract;
        gates?: GoalGate[];
        milestones?: string[] | GoalMilestone[];
        category?: string;
        icon?: string;
        parentGoalSessionId?: string;
    }): GoalState;
    instantiateTemplate(templateId: string, sessionId: string, targetOutcome?: string): GoalState | undefined;
    listTemplates(): readonly GoalTemplate[];
    getGoal(sessionId: string): GoalState | null;
    listGoals(queryOrFilter?: string | GoalQueryFilter): GoalState[];
    diffGoals(sessionIdA: string, sessionIdB: string): GoalDiffResult | undefined;
    addMilestone(sessionId: string, title: string, dependsOn?: string[]): boolean;
    completeMilestone(sessionId: string, milestoneId: string): boolean;
    delegateSubGoal(parentSessionId: string, childSessionId: string, subGoalTitle: string, options?: {
        maxTurns?: number;
        category?: string;
    }): GoalState | undefined;
    addSubgoal(sessionId: string, criterion: string): boolean;
    addGate(sessionId: string, commandOrGate: string | Partial<GoalGate>, options?: {
        name?: string;
        policy?: GoalGatePolicy;
        timeoutSeconds?: number;
        maxRetries?: number;
        autoRemediateCommand?: string;
    }): boolean;
    pauseGoal(sessionId: string, reason?: string): boolean;
    resumeGoal(sessionId: string): boolean;
    clearGoal(sessionId: string): boolean;
    updateGoal(sessionId: string, mutation: Partial<GoalState>): boolean;
    updateMilestone(sessionId: string, milestoneId: string, mutation: Partial<GoalMilestone>): boolean;
    completeGoal(sessionId: string, reason?: string): boolean;
    evaluateGates(sessionId: string, cwd?: string): Promise<{
        allPassed: boolean;
        passed: number;
        failed: number;
        totalEvaluated: number;
        remediationsAttempted: number;
        results: Array<{
            name: string;
            command: string;
            exitCode: number;
            policy: string;
        }>;
    }>;
    getTrajectory(sessionId: string): readonly GoalStepEvent[];
    getRetrospective(sessionId: string): GoalRetroSummary | undefined;
    getMetrics(): {
        totalInvocations: number;
        totalCompletedGoals: number;
        totalGatesEvaluated: number;
        totalRemediationsTriggered: number;
        activeGoalsCount: number;
        archivedGoalsCount: number;
        lastUpdatedMs: number;
    };
    evaluateTurn(sessionId: string, lastResponse: string, options?: {
        cwd?: string;
        currentFingerprint?: string;
        backgroundProcesses?: Array<{
            pid: number;
            session?: string;
            command?: string;
        }>;
        judgeFn?: (prompt: string) => Promise<{
            verdict: string;
            reason: string;
            wait_on_session?: string;
            wait_on_pid?: number;
            wait_for_seconds?: number;
        }>;
    }): Promise<GoalEvaluationResult>;
    /**
     * Interactive /goal Slash Command Router (Raycast/Alfred style ergonomics)
     */
    executeSlashCommand(sessionId: string, commandLine: string): {
        success: boolean;
        output: string;
    };
    getSubstrate(): BroccoliGoalSubstrate;
    getEngine(): DeterministicGoalEngine;
    getGroupedGoals(groupBy?: GoalGroupBy, sortBy?: GoalSortBy, sortDir?: GoalSortDirection, filter?: GoalQueryFilter): readonly GoalGroupedLane[];
    getGoalWithHierarchy(sessionId: string): GoalHierarchyReport | null;
    getVelocityMetrics(): GoalVelocityMetrics;
    bulkUpdateGoals(sessionIds: readonly string[], mutation: Partial<GoalState>): GoalBulkMutationResult;
    undo(sessionId: string): {
        success: boolean;
        restoredGoal?: GoalState;
        error?: string;
    };
    redo(sessionId: string): {
        success: boolean;
        restoredGoal?: GoalState;
        error?: string;
    };
    exportHtml(sessionId?: string): string;
    exportMarkdown(sessionId?: string): string;
    exportCsv(): string;
    exportJson(sessionId?: string): string;
    renderDagGraph(sessionId?: string): string;
    renderDashboard(sessionId?: string): string;
    toggleMilestoneChecklist(sessionId: string, milestoneId: string, checkId: string, done?: boolean): boolean;
    autoAssignSwarm(parentSessionId: string, workerSessionIds: readonly string[]): GoalSwarmBalanceResult;
    archiveCompletedGoals(cutoffMs?: number): GoalArchiveResult;
    cloneGoal(sourceSessionId: string, targetSessionId: string, options?: GoalCloneOptions): GoalState | null;
    adjustMilestoneProgress(sessionId: string, milestoneId: string, deltaPercent: number): boolean;
    setMilestoneBlocked(sessionId: string, milestoneId: string, blocked: boolean, reason?: string): boolean;
    auditGoalHealth(sessionId: string): GoalHealthAuditReport | null;
    diagnoseGoalRisks(sessionId: string): GoalRiskDiagnosis | null;
    tagGoalOrMilestone(sessionId: string, tags: string[], milestoneId?: string): boolean;
    setGoalDeadline(sessionId: string, deadlineMs: number, milestoneId?: string): boolean;
    decomposeGoalPrompt(prompt: string, category?: GoalCategory): GoalDecompositionResult;
    parseGoalDslQuery(rawQuery: string): GoalDslQueryFilter;
    queryGoalsDsl(dslFilterOrQuery: GoalDslQueryFilter | string): GoalState[];
    revertMilestone(sessionId: string, milestoneId: string, reason?: string): GoalMilestoneRollbackResult;
    getBurnupForecast(sessionId: string): GoalBurnupForecast | null;
    handOffMilestone(parentSessionId: string, milestoneId: string, targetWorkerSessionId: string, contextPayload?: Record<string, unknown>): GoalSwarmHandoffResult;
    watchdogEvaluateGates(sessionId: string): Promise<GoalWatchdogReport>;
}
