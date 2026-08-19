/**
 * Deterministic Goal Engine, Contract Parser, Quality Gate Pipeline, Milestone DAG & Diffing Engine
 * Reference: hermes-agent-main/hermes_cli/goals.py, hermes_cli/loops.py
 * Subsystem: Target #74 / ADR-117
 */
import type { GoalCategory, GoalContract, GoalDecompositionResult, GoalDiffResult, GoalDslQueryFilter, GoalEvaluationResult, GoalGate, GoalMilestone, GoalQueryFilter, GoalRetroSummary, GoalState, GoalTemplate, GoalWatchdogReport } from "../../../core/contracts/goal.contracts.js";
import { BroccoliGoalSubstrate } from "../../../sessions/extensions/goals/broccoli-goal-substrate.js";
export declare class DeterministicGoalEngine {
    private readonly substrate;
    private readonly templates;
    constructor(substrate?: BroccoliGoalSubstrate);
    private initTemplates;
    /**
     * Lists all available goal templates.
     */
    listTemplates(): readonly GoalTemplate[];
    /**
     * Retrieves a template by ID.
     */
    getTemplate(id: string): GoalTemplate | undefined;
    /**
     * Instantiates a new goal state from a template with topological milestone DAG.
     */
    instantiateTemplate(templateId: string, sessionId: string, targetOutcome?: string): GoalState | undefined;
    /**
     * Splits user-typed goal text into a headline + structured 5-field completion contract.
     */
    parseContract(text: string): {
        headline: string;
        contract: GoalContract;
    };
    /**
     * Performs structural diff comparison between two session goal states.
     */
    diffGoals(goalA: GoalState, goalB: GoalState): GoalDiffResult;
    /**
     * Parses Natural Query DSL expressions like 'is:active category:bugfix sort:progress'
     */
    parseQueryDSL(query: string): GoalQueryFilter;
    /**
     * Updates milestone states based on text mentions or explicit status toggles.
     */
    updateMilestonesFromText(milestones: GoalMilestone[], responseText: string): boolean;
    /**
     * Renders the byte-stable continuation prompt for the active goal.
     */
    renderContinuationPrompt(goal: string, contract?: GoalContract, subgoals?: string[], milestones?: GoalMilestone[]): string;
    /**
     * Generates a post-goal retrospective summary.
     */
    generateRetrospective(state: GoalState): GoalRetroSummary;
    /**
     * Evaluates quality gates, performs auto-remediation if configured, and evaluates turn progression.
     */
    evaluateGoalTurn(state: GoalState, lastResponse: string, cwd?: string): Promise<GoalEvaluationResult>;
    /**
     * Evaluates quality gates, performs auto-remediation if configured, and evaluates turn progression.
     */
    evaluateAfterTurn(options: {
        state: GoalState;
        lastResponse: string;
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
    private recordStep;
    /**
     * Intelligently parses natural language goal prompt and decomposes it into a DAG of milestones with dependencies and quality gates.
     */
    decomposeGoalPrompt(prompt: string, categoryOverride?: GoalCategory): GoalDecompositionResult;
    /**
     * Parses natural query DSL into structured filter parameters.
     */
    parseGoalDslQuery(rawQuery: string): GoalDslQueryFilter;
    /**
     * Executes a single quality gate with timeout, retry loop, and auto-remediation command.
     */
    evaluateGateWithRetries(sessionId: string, gate: GoalGate, cwd?: string): Promise<{
        exitCode: number;
        outputTail: string;
        remediated: boolean;
    }>;
    /**
     * Continuous Quality Gate Watchdog evaluating all gates with automated retries and remediation telemetry.
     */
    watchdogEvaluateGates(sessionId: string): Promise<GoalWatchdogReport>;
}
