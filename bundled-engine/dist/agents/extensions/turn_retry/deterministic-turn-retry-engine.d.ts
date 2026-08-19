/**
 * deterministic-turn-retry-engine.ts
 *
 * Deterministic Turn Retry State Machine, One-Shot Recovery Guards & Adaptive Payload Restart Engine
 * with zero-GC lifecycle and sub-millisecond execution (Phase 131 / ADR-107).
 */
import { type TurnRecoveryBranch, type TurnRestartSignalKey, type TurnRetryAttemptRecord, type TurnRetryConfig, type TurnRetryErrorCategory, type TurnRetryStateDescriptor, type TurnRetryWorkspaceSnapshot } from "../../../core/contracts/turn-retry.contracts.js";
export declare class DeterministicTurnRetryEngine {
    private readonly states;
    private readonly attempts;
    private readonly config;
    private activeStateId?;
    constructor(config?: Partial<TurnRetryConfig>);
    /**
     * Generates a deterministic state ID.
     */
    generateStateId(turnIndex: number, timestamp?: number): string;
    /**
     * Creates a new Turn Retry State.
     */
    createState(turnIndex: number, errorCategory?: TurnRetryErrorCategory): TurnRetryStateDescriptor;
    /**
     * Evaluates and trips a one-shot recovery guard.
     * Returns true if guard was newly tripped, false if already tripped (one-shot guarantee).
     */
    triggerGuard(stateId: string, branch: TurnRecoveryBranch, details?: string): boolean;
    /**
     * Sets an adaptive payload restart signal.
     */
    setRestartSignal(stateId: string, signalKey: TurnRestartSignalKey, value?: boolean, details?: string): void;
    /**
     * Classifies an incoming error and determines optimal recovery branch & restart signals.
     */
    classifyAndPlanRecovery(errorMsg: string, stateId?: string): {
        category: TurnRetryErrorCategory;
        recommendedGuard?: TurnRecoveryBranch;
        recommendedSignal?: TurnRestartSignalKey;
    };
    /**
     * Records a completed turn retry attempt.
     */
    recordAttempt(stateId: string, errorCategory: TurnRetryErrorCategory, errorMessage: string, guardTriggered?: TurnRecoveryBranch, signalEmitted?: TurnRestartSignalKey, success?: boolean, durationMs?: number): TurnRetryAttemptRecord;
    getState(stateId: string): TurnRetryStateDescriptor | undefined;
    updateStateStatus(stateId: string, status: TurnRetryStateDescriptor["status"]): boolean;
    bulkResetStates(stateIds: readonly string[]): void;
    bulkClearGuards(stateIds: readonly string[]): void;
    listStates(limit?: number): readonly TurnRetryStateDescriptor[];
    getAttempt(attemptId: string): TurnRetryAttemptRecord | undefined;
    listAttempts(stateId?: string, limit?: number): readonly TurnRetryAttemptRecord[];
    getActiveState(): TurnRetryStateDescriptor | undefined;
    exportSnapshot(): TurnRetryWorkspaceSnapshot;
    importSnapshot(snapshot: TurnRetryWorkspaceSnapshot): void;
    clear(): void;
}
