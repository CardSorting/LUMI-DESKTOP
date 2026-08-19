/**
 * thread-context-supervisor.ts
 *
 * Master supervisor coordinating thread context creation, worker wrapper propagation,
 * fail-closed approval evaluation, and zero-leak cleanup (Phase 133 / ADR-109 / Target #66).
 */
import type { BroccoliThreadContextSubstrate } from "../../../sessions/extensions/thread_context/broccoli-thread-context-substrate.js";
import type { DeterministicThreadContextEngine } from "./deterministic-thread-context-engine.js";
import type { AsyncTurnContextDescriptor, ContextPropagationConfig, ThreadContextMetricsReport, ExecutionDispatchEvent, SecurityApprovalCallback, SudoPasswordCallback } from "../../../core/contracts/thread-context.contracts.js";
export declare class ThreadContextSupervisor {
    private readonly substrate;
    private readonly engine;
    constructor(substrate: BroccoliThreadContextSubstrate, engine: DeterministicThreadContextEngine);
    configure(config: Partial<ContextPropagationConfig>): void;
    getConfig(): ContextPropagationConfig;
    getMetrics(): ThreadContextMetricsReport;
    getAuditLogs(): readonly ExecutionDispatchEvent[];
    getAllContexts(): readonly AsyncTurnContextDescriptor[];
    getActiveContext(): AsyncTurnContextDescriptor | undefined;
    /**
     * Spawns and registers a new async turn context.
     */
    spawnContext(params: {
        parentSessionId: string;
        platform: string;
        hasApprovalCallback?: boolean;
        hasSudoCallback?: boolean;
        isInteractive?: boolean;
        metadata?: Record<string, string>;
    }): AsyncTurnContextDescriptor;
    /**
     * Executes a target function inside a fully-bound AsyncLocalStorage context with fail-closed callbacks.
     */
    runInContext<T>(descriptor: AsyncTurnContextDescriptor, callbacks: {
        approvalCallback?: SecurityApprovalCallback;
        sudoPasswordCallback?: SudoPasswordCallback;
    }, fn: () => Promise<T>): Promise<T>;
    /**
     * Wraps an asynchronous task to propagate the parent async context into worker/background dispatches.
     */
    wrapWorkerDispatch<TArgs extends any[], TResult>(target: (...args: TArgs) => TResult | Promise<TResult>): (...args: TArgs) => Promise<TResult>;
    /**
     * Evaluates security approval for a command, enforcing fail-closed policies on missing callbacks.
     */
    requestDangerousApproval(command: string, reason: string): Promise<{
        approved: boolean;
        failClosed: boolean;
        rationale: string;
    }>;
    /**
     * Resolves sudo password from current async context.
     */
    requestSudo(): Promise<string | undefined>;
    auditHealth(): import("../../../core/contracts/thread-context.contracts.js").ThreadContextHealthAuditReport;
    getGroupedContexts(groupBy?: any, sortBy?: any, direction?: any): readonly import("../../../core/contracts/thread-context.contracts.js").ThreadContextGroupedLane[];
    queryDsl(query: any): readonly AsyncTurnContextDescriptor[];
    bulkPurge(contextIds: readonly string[]): import("../../../core/contracts/thread-context.contracts.js").ThreadContextBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
    getSubstrate(): BroccoliThreadContextSubstrate;
}
