import { BroccoliRepairMutationExecutor } from "./broccolidb-repair-executor.js";
import { RoadmapCompletionGate, type DynamicGateCriteria, type CompletionGateResult } from "../../../tooling/extensions/policy/roadmap-completion-gate.js";
export interface HarnessStepEvent {
    stepIndex: number;
    type: "user_input" | "model_thought" | "tool_call" | "tool_result" | "gate_evaluation" | "autonomous_feedback" | "auto_retry" | "final_response";
    content: string;
    timestamp: number;
    attempt?: number;
    gateResult?: CompletionGateResult;
}
export interface HarnessExecutionResult {
    status: "success" | "failure";
    totalSteps: number;
    durationMs: number;
    events: readonly HarnessStepEvent[];
    finalOutput: string;
}
export interface AutonomousHarnessOptions {
    maxAttempts?: number;
    gateId?: string;
    mockToolResultsPerAttempt?: Record<number, Record<string, string>>;
    simulateAttemptFailures?: number;
    customCriteria?: DynamicGateCriteria[];
    autoRepairOnFailure?: boolean;
}
/**
 * Pass 86 & Pass 193: Agent Loop Harness
 * Ingests test harness and turn loop control concepts from `packages/agent`.
 * Provides deterministic simulation of agent turns with mock tool invocation traces,
 * integrated with Attempt Completion Gate Strategy for fully autonomous multi-attempt execution.
 */
export declare class AgentLoopHarness {
    private events;
    readonly repairExecutor: BroccoliRepairMutationExecutor;
    readonly completionGate: RoadmapCompletionGate;
    constructor(workspaceRoot?: string);
    runHarnessTurn(prompt: string, mockToolResults?: Record<string, string>): Promise<HarnessExecutionResult>;
    runResilientHarnessTurn(prompt: string, mockToolResults?: Record<string, string>, simulateBrittleDropCount?: number): Promise<HarnessExecutionResult & {
        retryAttempts: number;
        connectionRecovered: boolean;
    }>;
    /**
     * Executes a turn under the Attempt Completion Gate Strategy, autonomously evaluating gate criteria
     * and auto-correcting across multiple attempts without requiring user intervention or feedback.
     */
    runAutonomousGatedTurn(prompt: string, options?: AutonomousHarnessOptions): Promise<HarnessExecutionResult & {
        attempts: number;
        gateResult: CompletionGateResult;
        autoRecovered: boolean;
    }>;
    getEventHistory(): readonly HarnessStepEvent[];
}
