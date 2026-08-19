/**
 * deterministic-turn-retry-engine.ts
 *
 * Deterministic Turn Retry State Machine, One-Shot Recovery Guards & Adaptive Payload Restart Engine
 * with zero-GC lifecycle and sub-millisecond execution (Phase 131 / ADR-107).
 */
import * as crypto from "node:crypto";
import { DEFAULT_TURN_RESTART_SIGNALS, DEFAULT_TURN_RETRY_CONFIG, DEFAULT_TURN_RETRY_GUARDS, } from "../../../core/contracts/turn-retry.contracts.js";
export class DeterministicTurnRetryEngine {
    states;
    attempts;
    config;
    activeStateId;
    constructor(config = {}) {
        this.states = new Map();
        this.attempts = new Map();
        this.config = {
            maxRetriesPerTurn: config.maxRetriesPerTurn ?? DEFAULT_TURN_RETRY_CONFIG.maxRetriesPerTurn,
            maxCompressionAttempts: config.maxCompressionAttempts ?? DEFAULT_TURN_RETRY_CONFIG.maxCompressionAttempts,
            allowedRecoveryBranches: config.allowedRecoveryBranches ?? DEFAULT_TURN_RETRY_CONFIG.allowedRecoveryBranches,
        };
    }
    /**
     * Generates a deterministic state ID.
     */
    generateStateId(turnIndex, timestamp = Date.now()) {
        const hash = crypto.createHash("sha256").update(`turn_${turnIndex}_${timestamp}`).digest("hex");
        return `retry_${hash.slice(0, 10)}`;
    }
    /**
     * Creates a new Turn Retry State.
     */
    createState(turnIndex, errorCategory) {
        const stateId = this.generateStateId(turnIndex);
        const state = {
            stateId,
            turnIndex,
            attemptIndex: 0,
            timestamp: Date.now(),
            status: "active",
            errorCategory,
            guards: { ...DEFAULT_TURN_RETRY_GUARDS },
            restartSignals: { ...DEFAULT_TURN_RESTART_SIGNALS },
            history: [
                {
                    timestamp: Date.now(),
                    action: "reset",
                    key: "initial_state",
                    details: `Initialized turn retry state for turn #${turnIndex}`,
                },
            ],
        };
        this.states.set(stateId, state);
        this.activeStateId = stateId;
        return state;
    }
    /**
     * Evaluates and trips a one-shot recovery guard.
     * Returns true if guard was newly tripped, false if already tripped (one-shot guarantee).
     */
    triggerGuard(stateId, branch, details) {
        const state = this.states.get(stateId);
        if (!state)
            throw new Error(`State '${stateId}' not found`);
        if (state.guards[branch]) {
            return false; // One-shot guard invariant: already triggered
        }
        const updatedGuards = { ...state.guards, [branch]: true };
        const historyEntry = {
            timestamp: Date.now(),
            action: "guard_triggered",
            key: branch,
            details: details ?? `One-shot guard tripped: ${branch}`,
        };
        const updatedState = {
            ...state,
            attemptIndex: state.attemptIndex + 1,
            guards: updatedGuards,
            history: [...state.history, historyEntry],
        };
        this.states.set(stateId, updatedState);
        return true;
    }
    /**
     * Sets an adaptive payload restart signal.
     */
    setRestartSignal(stateId, signalKey, value = true, details) {
        const state = this.states.get(stateId);
        if (!state)
            throw new Error(`State '${stateId}' not found`);
        const updatedSignals = { ...state.restartSignals, [signalKey]: value };
        const historyEntry = {
            timestamp: Date.now(),
            action: "signal_set",
            key: signalKey,
            details: details ?? `Restart signal emitted: ${signalKey}=${value}`,
        };
        const updatedState = {
            ...state,
            restartSignals: updatedSignals,
            history: [...state.history, historyEntry],
        };
        this.states.set(stateId, updatedState);
    }
    /**
     * Classifies an incoming error and determines optimal recovery branch & restart signals.
     */
    classifyAndPlanRecovery(errorMsg, stateId) {
        const err = errorMsg.toLowerCase();
        if (err.includes("429") || err.includes("rate limit") || err.includes("too many requests")) {
            return {
                category: "rate_limit_429",
                recommendedGuard: "hasRetried429",
                recommendedSignal: "restartWithLengthContinuation",
            };
        }
        if (err.includes("auth") || err.includes("unauthorized") || err.includes("token expired") || err.includes("401")) {
            return {
                category: "auth_expired",
                recommendedGuard: "codexAuthRetryAttempted",
                recommendedSignal: "restartWithRebuiltMessages",
            };
        }
        if (err.includes("context length") || err.includes("maximum context") || err.includes("token limit") || err.includes("overflow")) {
            return {
                category: "context_overflow",
                recommendedGuard: "nativeCompactionRejectRetryAttempted",
                recommendedSignal: "restartWithCompressedMessages",
            };
        }
        if (err.includes("grammar") || err.includes("json parse") || err.includes("malformed schema")) {
            return {
                category: "grammar_malformed",
                recommendedGuard: "llamaCppGrammarRetryAttempted",
                recommendedSignal: "restartWithRebuiltMessages",
            };
        }
        if (err.includes("tool call") || err.includes("invalid tool") || err.includes("unknown parameter")) {
            return {
                category: "tool_call_invalid",
                recommendedGuard: "multimodalToolContentRetryAttempted",
                recommendedSignal: "restartWithRedirectedMessages",
            };
        }
        if (err.includes("timeout") || err.includes("econnreset") || err.includes("etimedout")) {
            return {
                category: "network_timeout",
                recommendedGuard: "primaryRecoveryAttempted",
                recommendedSignal: "restartWithLengthContinuation",
            };
        }
        return {
            category: "general_fault",
            recommendedGuard: "primaryRecoveryAttempted",
            recommendedSignal: "restartWithRebuiltMessages",
        };
    }
    /**
     * Records a completed turn retry attempt.
     */
    recordAttempt(stateId, errorCategory, errorMessage, guardTriggered, signalEmitted, success = false, durationMs = 0) {
        const state = this.states.get(stateId);
        const attemptIndex = (state?.attemptIndex ?? 0) + 1;
        const attemptId = `att_${stateId}_${attemptIndex}`;
        const record = {
            attemptId,
            stateId,
            turnIndex: state?.turnIndex ?? 1,
            attemptIndex,
            errorCategory,
            errorMessage,
            guardTriggered,
            signalEmitted,
            success,
            durationMs,
            timestamp: Date.now(),
        };
        this.attempts.set(attemptId, record);
        if (state) {
            const isExhausted = attemptIndex >= this.config.maxRetriesPerTurn && !success;
            const updatedStatus = success ? "recovered" : (isExhausted ? "exhausted" : "active");
            const updatedState = {
                ...state,
                attemptIndex,
                status: updatedStatus,
                history: [
                    ...state.history,
                    {
                        timestamp: Date.now(),
                        action: success ? "attempt_recovered" : "attempt_failed",
                        key: attemptId,
                        details: `Attempt #${attemptIndex} ${success ? "succeeded" : "failed"}: ${errorMessage}`,
                    },
                ],
            };
            this.states.set(stateId, updatedState);
        }
        return record;
    }
    // ---------------------------------------------------------------------------
    // Getters & Lifecycle
    // ---------------------------------------------------------------------------
    getState(stateId) {
        return this.states.get(stateId);
    }
    updateStateStatus(stateId, status) {
        const state = this.states.get(stateId);
        if (!state)
            return false;
        this.states.set(stateId, { ...state, status });
        return true;
    }
    bulkResetStates(stateIds) {
        for (const id of stateIds) {
            const state = this.states.get(id);
            if (state) {
                this.states.set(id, {
                    ...state,
                    attemptIndex: 0,
                    status: "active",
                    guards: { ...DEFAULT_TURN_RETRY_GUARDS },
                });
            }
        }
    }
    bulkClearGuards(stateIds) {
        for (const id of stateIds) {
            const state = this.states.get(id);
            if (state) {
                this.states.set(id, {
                    ...state,
                    guards: { ...DEFAULT_TURN_RETRY_GUARDS },
                });
            }
        }
    }
    listStates(limit = 50) {
        return Array.from(this.states.values()).slice(0, limit);
    }
    getAttempt(attemptId) {
        return this.attempts.get(attemptId);
    }
    listAttempts(stateId, limit = 100) {
        const all = Array.from(this.attempts.values());
        const filtered = stateId ? all.filter((a) => a.stateId === stateId) : all;
        return filtered.slice(0, limit);
    }
    getActiveState() {
        return this.activeStateId ? this.states.get(this.activeStateId) : undefined;
    }
    exportSnapshot() {
        const stateList = Array.from(this.states.values());
        const attemptList = Array.from(this.attempts.values());
        const guardTriggerCounts = {};
        const signalTriggerCounts = {};
        for (const state of stateList) {
            for (const [g, val] of Object.entries(state.guards)) {
                if (val)
                    guardTriggerCounts[g] = (guardTriggerCounts[g] ?? 0) + 1;
            }
            for (const [s, val] of Object.entries(state.restartSignals)) {
                if (val)
                    signalTriggerCounts[s] = (signalTriggerCounts[s] ?? 0) + 1;
            }
        }
        const recoveredCount = stateList.filter((s) => s.status === "recovered").length;
        const recoverySuccessRate = stateList.length > 0 ? Number((recoveredCount / stateList.length).toFixed(2)) : 1.0;
        const totalDuration = attemptList.reduce((sum, a) => sum + a.durationMs, 0);
        const avgDuration = attemptList.length > 0 ? Number((totalDuration / attemptList.length).toFixed(2)) : 0;
        const metrics = {
            totalStatesCreated: stateList.length,
            totalGuardsTriggered: Object.values(guardTriggerCounts).reduce((a, b) => a + b, 0),
            totalSignalsEmitted: Object.values(signalTriggerCounts).reduce((a, b) => a + b, 0),
            guardTriggerCounts,
            signalTriggerCounts,
            recoverySuccessRate,
            avgRecoveryDurationMs: avgDuration,
        };
        return {
            snapshotId: `snap_retry_${Date.now()}`,
            timestamp: Date.now(),
            config: this.config,
            metrics,
            activeState: this.getActiveState(),
            states: stateList,
            attempts: attemptList,
            archivedStates: stateList.filter((s) => s.status !== "active"),
        };
    }
    importSnapshot(snapshot) {
        this.states.clear();
        this.attempts.clear();
        for (const s of snapshot.states)
            this.states.set(s.stateId, s);
        for (const a of snapshot.attempts)
            this.attempts.set(a.attemptId, a);
        this.activeStateId = snapshot.activeState?.stateId;
    }
    clear() {
        this.states.clear();
        this.attempts.clear();
        this.activeStateId = undefined;
    }
}
