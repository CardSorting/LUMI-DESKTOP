/**
 * turn-retry-supervisor.ts
 *
 * Master Turn Retry Supervisor orchestrating one-shot recovery guards,
 * adaptive payload restart signals, error classification, and state recovery (Phase 131 / ADR-107).
 */
import { DeterministicTurnRetryEngine } from "./deterministic-turn-retry-engine.js";
import { BroccoliTurnRetrySubstrate } from "../../../sessions/extensions/turn_retry/broccoli-turn-retry-substrate.js";
export class TurnRetrySupervisor {
    engine;
    substrate;
    currentFrame;
    constructor(substrate, engine) {
        this.substrate = substrate ?? new BroccoliTurnRetrySubstrate();
        this.engine = engine ?? new DeterministicTurnRetryEngine();
        this.currentFrame = 1;
    }
    setFrameIndex(frame) {
        this.currentFrame = frame;
    }
    /**
     * Initializes a new Turn Retry state descriptor.
     */
    createState(turnIndex, errorCategory) {
        const state = this.engine.createState(turnIndex, errorCategory);
        this.substrate.recordState(state);
        return state;
    }
    /**
     * Evaluates and trips a one-shot recovery guard.
     */
    triggerGuard(stateId, branch, details) {
        const ok = this.engine.triggerGuard(stateId, branch, details);
        const updated = this.engine.getState(stateId);
        if (updated) {
            this.substrate.recordState(updated);
        }
        return ok;
    }
    /**
     * Emits an adaptive payload restart signal.
     */
    setRestartSignal(stateId, signalKey, value = true, details) {
        this.engine.setRestartSignal(stateId, signalKey, value, details);
        const updated = this.engine.getState(stateId);
        if (updated) {
            this.substrate.recordState(updated);
        }
    }
    /**
     * Classifies an error, trips the recommended guard, emits restart signal, and records attempt.
     */
    classifyAndRecover(turnIndex, errorMessage, stateId) {
        let activeStateId = stateId;
        if (!activeStateId) {
            const newState = this.createState(turnIndex);
            activeStateId = newState.stateId;
        }
        const plan = this.engine.classifyAndPlanRecovery(errorMessage, activeStateId);
        let guardFired = false;
        if (plan.recommendedGuard) {
            guardFired = this.triggerGuard(activeStateId, plan.recommendedGuard, `Auto-recovery from: ${errorMessage}`);
        }
        if (plan.recommendedSignal) {
            this.setRestartSignal(activeStateId, plan.recommendedSignal, true, `Auto-restart signal for: ${plan.category}`);
        }
        const attempt = this.engine.recordAttempt(activeStateId, plan.category, errorMessage, plan.recommendedGuard, plan.recommendedSignal, guardFired, 10);
        this.substrate.recordAttempt(attempt);
        const updatedState = this.engine.getState(activeStateId);
        if (updatedState) {
            this.substrate.recordState(updatedState);
        }
        return {
            stateId: activeStateId,
            category: plan.category,
            guardTriggered: plan.recommendedGuard,
            signalEmitted: plan.recommendedSignal,
            canRetry: guardFired,
            attempt,
        };
    }
    recordAttempt(stateId, errorCategory, errorMessage, guardTriggered, signalEmitted, success = false, durationMs = 0) {
        const attempt = this.engine.recordAttempt(stateId, errorCategory, errorMessage, guardTriggered, signalEmitted, success, durationMs);
        this.substrate.recordAttempt(attempt);
        const updated = this.engine.getState(stateId);
        if (updated) {
            this.substrate.recordState(updated);
        }
        return attempt;
    }
    // ---------------------------------------------------------------------------
    // Queries & Diagnostics
    // ---------------------------------------------------------------------------
    getState(stateId) {
        return this.engine.getState(stateId) ?? this.substrate.getState(stateId);
    }
    listStates(limit = 20) {
        return this.substrate.listStates(limit);
    }
    listAttempts(stateId, limit = 50) {
        return this.substrate.listAttempts(stateId, limit);
    }
    updateStateStatus(stateId, status) {
        this.engine.updateStateStatus(stateId, status);
        return this.substrate.updateStateStatus(stateId, status);
    }
    auditHealth() {
        return this.substrate.auditTurnRetryHealth();
    }
    getMetrics() {
        return this.substrate.getTurnRetryMetrics();
    }
    getGroupedStates(groupBy, sortBy, direction) {
        return this.substrate.getGroupedStates(groupBy, sortBy, direction);
    }
    queryDsl(query) {
        return this.substrate.queryStatesDsl(query);
    }
    bulkReset(stateIds) {
        this.engine.bulkResetStates(stateIds);
        return this.substrate.bulkResetStates(stateIds);
    }
    bulkClearGuards(stateIds) {
        this.engine.bulkClearGuards(stateIds);
        return this.substrate.bulkClearGuards(stateIds);
    }
    getStats() {
        return this.substrate.exportSnapshot();
    }
    undo() {
        return this.substrate.undo();
    }
    redo() {
        return this.substrate.redo();
    }
    exportHtml() {
        return this.substrate.exportInteractiveHtmlView();
    }
    exportMarkdown() {
        return this.substrate.exportMarkdownReport();
    }
    exportCsv() {
        return this.substrate.exportCsvReport();
    }
    getEngine() {
        return this.engine;
    }
    getSubstrate() {
        return this.substrate;
    }
}
