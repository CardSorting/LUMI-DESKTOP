export type GateCriterionSeverity = "critical" | "high" | "medium" | "low" | "advisory";
export type GateCriterionCategory = "integrity" | "safety" | "correctness" | "quality" | "performance" | "governance" | "admission";
export type GatePhase = "admission" | "in_flight" | "completion" | "postmortem";
export type EvaluationAggregationPolicy = "all_required" | "weighted_threshold" | "short_circuit_on_critical";
export type RemediationStrategyType = "PATCH_LOCAL" | "REWRITE_MODULE" | "PIVOT_APPROACH" | "EXPAND_CONTEXT" | "SIMPLIFY_SCOPE" | "ESCALATE_REASONING" | "RESTORE_CHECKPOINT";
export interface RemediationDirective {
    strategy: RemediationStrategyType;
    rootCause: string;
    priorityCriteria: string[];
    actionSteps: string[];
    promptPayload: string;
    isStagnantEscalation?: boolean;
}
export interface GateCriteria {
    id: string;
    description: string;
    required: boolean;
    evaluated: boolean;
    passed: boolean;
    severity?: GateCriterionSeverity;
    category?: GateCriterionCategory;
    phase?: GatePhase;
    weight?: number;
    detail?: string;
    evaluatedAt?: number;
    durationMs?: number;
}
export interface AttemptDiff {
    newlyPassing: string[];
    newlyFailing: string[];
    stagnantFailing: string[];
    improvedScore: boolean;
    scoreDelta: number;
    isDivergent?: boolean;
}
export interface AttemptFingerprint {
    responseHash: string;
    toolsHash: string;
    combinedHash: string;
    isZeroDeltaStagnant?: boolean;
}
export interface CompletionGateResult {
    allowedToProceed: boolean;
    gateId: string;
    criteriaResults: GateCriteria[];
    summary: string;
    blockingCriteria?: GateCriteria[];
    advisoryCriteria?: GateCriteria[];
    autonomousFeedback?: string;
    remediationDirective?: RemediationDirective;
    fingerprint?: AttemptFingerprint;
    evaluatedAt?: number;
    evaluationDurationMs?: number;
    passRate?: number;
    score?: number;
    maxScore?: number;
    diffFromPreviousAttempt?: AttemptDiff;
}
export interface AttemptGateEvaluationContext {
    gateId: string;
    attempt: number;
    maxAttempts: number;
    prompt: string;
    responseCandidate?: string;
    toolResults?: Array<{
        name: string;
        output?: unknown;
        error?: string;
    }>;
    errorMessage?: string;
    history?: Array<{
        attempt: number;
        gateResult: CompletionGateResult;
        feedbackSent?: string;
        durationMs?: number;
        fingerprint?: AttemptFingerprint;
    }>;
    metadata?: Record<string, unknown>;
    now?: () => number;
}
export type CriterionEvaluatorFn = (context: AttemptGateEvaluationContext) => Promise<boolean | {
    passed: boolean;
    detail?: string;
    score?: number;
    metadata?: Record<string, unknown>;
}> | boolean | {
    passed: boolean;
    detail?: string;
    score?: number;
    metadata?: Record<string, unknown>;
};
export interface DynamicGateCriteria extends GateCriteria {
    evaluator?: CriterionEvaluatorFn;
}
export type BackoffStrategy = "none" | "linear" | "exponential" | "jittered";
export type CircuitBreakerStatus = "CLOSED" | "OPEN" | "HALF_OPEN";
export interface CircuitBreakerState {
    status: CircuitBreakerStatus;
    consecutiveFailures: number;
    trippedUntil: number;
    probeInFlight?: boolean;
}
export interface CircuitBreakerConfig {
    maxConsecutiveFailures?: number;
    cooldownMs?: number;
    enabled?: boolean;
}
export interface FlightEvent {
    timestamp: number;
    elapsedMs: number;
    type: "attempt_started" | "evaluator_invoked" | "evaluator_completed" | "diff_computed" | "feedback_synthesized" | "directive_escalated" | "oscillation_guarded" | "stagnation_trapped" | "circuit_breaker_tripped" | "candidate_arbitrated" | "dag_step_executed" | "gate_completed";
    attempt: number;
    gateId: string;
    detail: string;
    metadata?: Record<string, unknown>;
}
export interface FlightLog {
    gateId: string;
    startedAt: number;
    completedAt?: number;
    totalDurationMs: number;
    attemptsCount: number;
    events: FlightEvent[];
    initialStrategy: RemediationStrategyType;
    finalStrategy: RemediationStrategyType;
    success: boolean;
}
export declare class AttemptFlightRecorder {
    private readonly events;
    private readonly startedAt;
    private readonly gateId;
    private initialStrategy;
    private finalStrategy;
    private success;
    constructor(gateId: string);
    recordEvent(type: FlightEvent["type"], attempt: number, detail: string, metadata?: Record<string, unknown>): void;
    setStrategyProgression(initial: RemediationStrategyType, final: RemediationStrategyType): void;
    setCompletion(success: boolean): void;
    getEvents(): readonly FlightEvent[];
    exportFlightLog(): FlightLog;
    generateFlightLogMarkdown(): string;
}
export interface CriterionScoreResult {
    score: number;
    maxScore: number;
    passRate: number;
    passedCount: number;
    totalCount: number;
    blockingCount: number;
    passed: boolean;
    summary: string;
}
export declare class CriterionScoreEvaluator {
    static evaluateScore(criteria: GateCriteria[], minScoreToPass?: number, policy?: EvaluationAggregationPolicy): CriterionScoreResult;
}
/**
 * Backward compatibility alias for direct criterion scoring without voting or quorum locks.
 */
export declare class ConsensusArbiter {
    static evaluateConsensus(votes: Array<{
        evaluatorId: string;
        passed: boolean;
        score?: number;
        weight?: number;
        severity?: GateCriterionSeverity;
    }>, config?: {
        threshold?: string | number;
        minScoreToPass?: number;
    }): CriterionScoreResult;
}
export interface CandidateBranchEvaluation<T = unknown> {
    candidateIndex: number;
    candidateValue?: T;
    responseCandidate?: string;
    gateResult: CompletionGateResult;
    score: number;
    criticalViolations: number;
    rank: number;
}
export interface CandidateArbitrationResult<T = unknown> {
    winningCandidateIndex: number;
    winningCandidate?: T;
    winningGateResult: CompletionGateResult;
    candidatesEvaluated: number;
    rankedEvaluations: CandidateBranchEvaluation<T>[];
    selectionReason: string;
}
export interface GateNode {
    gateId: string;
    dependencies: string[];
    shortCircuitOnFailure?: boolean;
}
export interface DagExecutionReport {
    success: boolean;
    totalDurationMs: number;
    executedGates: string[];
    skippedGates: string[];
    gateResults: Record<string, CompletionGateResult>;
    summary: string;
}
export declare class GatePipelineDag {
    private readonly nodes;
    addGateNode(gateId: string, dependencies?: string[], shortCircuitOnFailure?: boolean): this;
    getExecutionOrder(): string[];
    executeDag(gateEngine: RoadmapCompletionGate, context: AttemptGateEvaluationContext): Promise<DagExecutionReport>;
}
export interface DiagnosticMicroPatch {
    filePath?: string;
    line?: number;
    diagnosticCode?: string;
    message: string;
    suggestedAction: string;
}
export declare class DiagnosticPatchSynthesizer {
    static extractDiagnostics(errorMessage?: string, toolResults?: Array<{
        name: string;
        output?: unknown;
        error?: string;
    }>): DiagnosticMicroPatch[];
}
export interface AttemptGateStrategyConfig {
    maxAttempts?: number;
    failClosedOnTimeout?: boolean;
    autoSynthesizeFeedback?: boolean;
    aggregationPolicy?: EvaluationAggregationPolicy;
    minScoreToPass?: number;
    backoffStrategy?: BackoffStrategy;
    initialBackoffMs?: number;
    maxBackoffMs?: number;
    detectOscillation?: boolean;
    oscillationThreshold?: number;
    circuitBreaker?: CircuitBreakerConfig;
    customFeedbackGenerator?: (result: CompletionGateResult, attempt: number, maxAttempts: number) => string;
    onAttemptEvaluated?: (attempt: number, result: CompletionGateResult) => void;
    onAttemptRetry?: (attempt: number, delayMs: number, reason: string) => void;
    onOscillationDetected?: (attempt: number, repeatedFailures: string[]) => void;
    onStrategyEscalated?: (attempt: number, oldStrategy: RemediationStrategyType, newStrategy: RemediationStrategyType) => void;
    onStagnationDetected?: (attempt: number, fingerprint: AttemptFingerprint) => void;
}
export interface AutonomousAttemptExecutionResult<T = unknown> {
    success: boolean;
    attempts: number;
    finalResult?: T;
    gateResult: CompletionGateResult;
    attemptHistory: Array<{
        attempt: number;
        gateResult: CompletionGateResult;
        feedbackSent?: string;
        durationMs?: number;
        remediationDirective?: RemediationDirective;
        fingerprint?: AttemptFingerprint;
    }>;
    summary: string;
    totalDurationMs: number;
    oscillationDetected?: boolean;
    circuitBreakerTripped?: boolean;
    zeroDeltaStagnant?: boolean;
    activeRemediationStrategy?: RemediationStrategyType;
    flightLog?: FlightLog;
}
/**
 * RoadmapCompletionGate.
 * Absorbed from packages/codemarie/src/services/roadmap/RoadmapCompletionGate.ts (Pass 82 / ADR-012).
 * Upgraded with Pass 193 Apex / Sovereign Tier Attempt Completion Gate Strategy (ADR-084).
 *
 * Verifies quality gate requirements and completion criteria before phase execution transitions,
 * supporting dynamic evaluators, deterministic fingerprinting, zero-delta stagnation traps,
 * forensic flight recording, consensus arbitration, multi-branch candidate evaluation,
 * DAG pipelines, anti-oscillation guards, circuit breakers, and multi-attempt self-healing loops.
 */
export declare class RoadmapCompletionGate {
    private readonly gateCriteriaMap;
    private readonly gateEvaluatorMap;
    private readonly gateMetadataMap;
    private readonly circuitBreakerStateMap;
    registerGate(gateId: string, criteria: GateCriteria[]): void;
    registerDynamicGate(gateId: string, criteria: DynamicGateCriteria[], metadata?: Record<string, unknown>): void;
    recordCriterionEvidence(gateId: string, criterionId: string, passed: boolean, detail?: string, metadata?: {
        durationMs?: number;
        category?: GateCriterionCategory;
        weight?: number;
    }): void;
    batchRecordEvidence(gateId: string, evidence: Record<string, boolean | {
        passed: boolean;
        detail?: string;
        durationMs?: number;
        weight?: number;
    }>): void;
    resetGateEvidence(gateId: string): void;
    getGateCriteria(gateId: string): readonly GateCriteria[] | undefined;
    hasGate(gateId: string): boolean;
    cloneGate(sourceGateId: string, targetGateId: string): void;
    pipeGates(newGateId: string, ...sourceGateIds: string[]): void;
    computeAttemptFingerprint(response?: string, toolResults?: Array<{
        name: string;
        output?: unknown;
        error?: string;
    }>, history?: Array<{
        fingerprint?: AttemptFingerprint;
    }>): AttemptFingerprint;
    evaluateGate(gateId: string): CompletionGateResult;
    evaluateAttemptGate(gateId: string, context: AttemptGateEvaluationContext, aggregationPolicy?: EvaluationAggregationPolicy, minScoreToPass?: number): Promise<CompletionGateResult>;
    computeAttemptDiff(currentCriteria: GateCriteria[], currentScore: number, history?: Array<{
        attempt: number;
        gateResult: CompletionGateResult;
        feedbackSent?: string;
    }>): AttemptDiff | undefined;
    deriveRemediationDirective(result: CompletionGateResult, attempt: number, maxAttempts: number, history?: Array<{
        attempt: number;
        gateResult: CompletionGateResult;
        feedbackSent?: string;
    }>, diff?: AttemptDiff): RemediationDirective;
    deriveAutonomousFeedback(result: CompletionGateResult, attempt: number, maxAttempts: number, history?: Array<{
        attempt: number;
        gateResult: CompletionGateResult;
        feedbackSent?: string;
    }>, diff?: AttemptDiff): string;
    private detectRepeatedFailures;
    evaluateAttemptCandidates<T = unknown>(gateId: string, candidates: Array<{
        candidateValue?: T;
        response?: string;
        toolResults?: Array<{
            name: string;
            output?: unknown;
            error?: string;
        }>;
    }>, baseContextOptions?: Partial<AttemptGateEvaluationContext>): Promise<CandidateArbitrationResult<T>>;
    executeAutonomousAttemptLoop<T>(gateId: string, attemptExecutor: (attempt: number, feedback?: string, directive?: RemediationDirective) => Promise<{
        response?: string;
        toolResults?: Array<{
            name: string;
            output?: unknown;
            error?: string;
        }>;
        error?: string;
        value?: T;
    }>, options?: AttemptGateStrategyConfig): Promise<AutonomousAttemptExecutionResult<T>>;
    getCircuitBreakerStatus(gateId: string): CircuitBreakerStatus;
    private isCircuitBreakerOpen;
    private recordCircuitBreakerTrip;
    resetCircuitBreaker(gateId: string): void;
    private calculateBackoff;
}
/**
 * Standard industry-standard factory templates for common attempt completion gate strategies.
 */
export declare class AttemptCompletionGateStrategy {
    static createResponseVerificationGate(gateId?: string): DynamicGateCriteria[];
    static createAutonomousRepairGate(gateId?: string): DynamicGateCriteria[];
    static createTriadAuditGate(gateId?: string): DynamicGateCriteria[];
    static createBenchmarkWorkloadGate(gateId?: string): DynamicGateCriteria[];
    static createSecurityGuardrailGate(gateId?: string): DynamicGateCriteria[];
    static createAdmissionGate(gateId?: string): DynamicGateCriteria[];
}
