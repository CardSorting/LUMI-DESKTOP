/**
 * deterministic-thread-context-engine.ts
 *
 * Pure TypeScript AsyncLocalStorage Context Holder, Security Callback Propagator
 * & Fail-Closed Approval Gate Engine (Phase 133 / ADR-109 / Target #66).
 */
import type { AsyncTurnContextDescriptor, ContextPropagationConfig, SecurityApprovalCallback, SudoPasswordCallback } from "../../../core/contracts/thread-context.contracts.js";
export interface ActiveContextStore {
    descriptor: AsyncTurnContextDescriptor;
    approvalCallback?: SecurityApprovalCallback;
    sudoPasswordCallback?: SudoPasswordCallback;
}
export declare class DeterministicThreadContextEngine {
    private readonly asyncLocalStorage;
    /**
     * Returns the currently active context store, if one is running in the current async execution stack.
     */
    getActiveContextStore(): ActiveContextStore | undefined;
    /**
     * Executes a synchronous or asynchronous function within a bound execution context.
     */
    runWithStore<T>(store: ActiveContextStore, fn: () => T): T;
    /**
     * Evaluates if a dangerous command should be approved or blocked under fail-closed security rules.
     */
    evaluateApproval(command: string, reason: string, config: ContextPropagationConfig): Promise<{
        approved: boolean;
        failClosed: boolean;
        rationale: string;
    }>;
    /**
     * Resolves sudo password from the active context's callback.
     */
    evaluateSudo(): Promise<string | undefined>;
    /**
     * Creates a callable wrapper that propagates the active thread context across async worker dispatches.
     */
    propagateContext<TArgs extends any[], TResult>(target: (...args: TArgs) => TResult | Promise<TResult>): (...args: TArgs) => Promise<TResult>;
    /**
     * Spawns a child context descriptor inheriting parent platform and security metadata.
     */
    createChildDescriptor(parent: AsyncTurnContextDescriptor, childId: string, metadataOverrides?: Record<string, string>): AsyncTurnContextDescriptor;
    /**
     * Formats a summary string of context descriptor state.
     */
    formatContextSummary(desc: AsyncTurnContextDescriptor): string;
}
