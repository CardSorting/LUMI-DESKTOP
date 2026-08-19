/**
 * turn-retry-supervisor.ts
 *
 * Master Turn Retry Supervisor orchestrating one-shot recovery guards,
 * adaptive payload restart signals, error classification, and state recovery (Phase 131 / ADR-107).
 */
import type { TurnRecoveryBranch, TurnRestartSignalKey, TurnRetryAttemptRecord, TurnRetryBulkMutationResult, TurnRetryDslQueryFilter, TurnRetryErrorCategory, TurnRetryGroupBy, TurnRetryGroupedLane, TurnRetryHealthAuditReport, TurnRetryMetricsReport, TurnRetrySortBy, TurnRetrySortDirection, TurnRetryStateDescriptor, TurnRetryWorkspaceSnapshot } from "../../../core/contracts/turn-retry.contracts.js";
import { DeterministicTurnRetryEngine } from "./deterministic-turn-retry-engine.js";
import { BroccoliTurnRetrySubstrate } from "../../../sessions/extensions/turn_retry/broccoli-turn-retry-substrate.js";
export declare class TurnRetrySupervisor {
    private readonly engine;
    private readonly substrate;
    private currentFrame;
    constructor(substrate?: BroccoliTurnRetrySubstrate, engine?: DeterministicTurnRetryEngine);
    setFrameIndex(frame: number): void;
    /**
     * Initializes a new Turn Retry state descriptor.
     */
    createState(turnIndex: number, errorCategory?: TurnRetryErrorCategory): TurnRetryStateDescriptor;
    /**
     * Evaluates and trips a one-shot recovery guard.
     */
    triggerGuard(stateId: string, branch: TurnRecoveryBranch, details?: string): boolean;
    /**
     * Emits an adaptive payload restart signal.
     */
    setRestartSignal(stateId: string, signalKey: TurnRestartSignalKey, value?: boolean, details?: string): void;
    /**
     * Classifies an error, trips the recommended guard, emits restart signal, and records attempt.
     */
    classifyAndRecover(turnIndex: number, errorMessage: string, stateId?: string): {
        stateId: string;
        category: TurnRetryErrorCategory;
        guardTriggered?: TurnRecoveryBranch;
        signalEmitted?: TurnRestartSignalKey;
        canRetry: boolean;
        attempt: TurnRetryAttemptRecord;
    };
    recordAttempt(stateId: string, errorCategory: TurnRetryErrorCategory, errorMessage: string, guardTriggered?: TurnRecoveryBranch, signalEmitted?: TurnRestartSignalKey, success?: boolean, durationMs?: number): TurnRetryAttemptRecord;
    getState(stateId: string): TurnRetryStateDescriptor | undefined;
    listStates(limit?: number): readonly TurnRetryStateDescriptor[];
    listAttempts(stateId?: string, limit?: number): readonly TurnRetryAttemptRecord[];
    updateStateStatus(stateId: string, status: TurnRetryStateDescriptor["status"]): boolean;
    auditHealth(): TurnRetryHealthAuditReport;
    getMetrics(): TurnRetryMetricsReport;
    getGroupedStates(groupBy?: TurnRetryGroupBy, sortBy?: TurnRetrySortBy, direction?: TurnRetrySortDirection): readonly TurnRetryGroupedLane[];
    queryDsl(query: TurnRetryDslQueryFilter | string): readonly TurnRetryStateDescriptor[];
    bulkReset(stateIds: readonly string[]): TurnRetryBulkMutationResult;
    bulkClearGuards(stateIds: readonly string[]): TurnRetryBulkMutationResult;
    getStats(): TurnRetryWorkspaceSnapshot;
    undo(): boolean;
    redo(): boolean;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
    getEngine(): DeterministicTurnRetryEngine;
    getSubstrate(): BroccoliTurnRetrySubstrate;
}
