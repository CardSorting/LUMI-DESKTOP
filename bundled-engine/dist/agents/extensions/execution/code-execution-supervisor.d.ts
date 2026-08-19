/**
 * code-execution-supervisor.ts
 *
 * Master Code Execution Supervisor orchestrating sandboxed script execution,
 * programmatic tool calling, security policy enforcement, and SLA health audits (Phase 82 / ADR-034).
 */
import type { CodeExecutionLanguage, ExecutionBulkMutationResult, ExecutionDslQueryFilter, ExecutionGroupBy, ExecutionGroupedLane, ExecutionHealthAuditReport, ExecutionMetricsReport, ExecutionRecord, ExecutionSortBy, ExecutionSortDirection, ExecutionWorkspaceSnapshot, ProgrammaticToolCall, SandboxContext } from "../../../core/contracts/execution.contracts.js";
import { DeterministicCodeExecutor } from "../../../tooling/extensions/execution/deterministic-code-executor.js";
import { BroccoliExecutionSubstrate } from "../../../sessions/extensions/execution/broccoli-execution-substrate.js";
export declare class CodeExecutionSupervisor {
    private readonly executor;
    private readonly substrate;
    private currentFrame;
    private toolDispatcher?;
    private availableTools;
    constructor(executor?: DeterministicCodeExecutor, substrate?: BroccoliExecutionSubstrate);
    setToolDispatcher(dispatcher: (name: string, args: Record<string, unknown>) => Promise<unknown>, tools?: readonly string[]): void;
    setFrameIndex(frame: number): void;
    /**
     * Executes a code snippet in the sandbox environment.
     */
    executeCode(code: string, language?: CodeExecutionLanguage, context?: Partial<SandboxContext>, toolHandler?: (name: string, args: Record<string, unknown>) => Promise<unknown>): Promise<ExecutionRecord>;
    /**
     * Evaluates a runbook script with programmatic tool call capability.
     */
    evaluateScript(script: string, toolsAvailable?: readonly string[]): Promise<ExecutionRecord>;
    getExecution(id: string): ExecutionRecord | undefined;
    listExecutions(limit?: number): readonly ExecutionRecord[];
    listToolCalls(executionId?: string, limit?: number): readonly ProgrammaticToolCall[];
    auditHealth(): ExecutionHealthAuditReport;
    getMetrics(): ExecutionMetricsReport;
    getGroupedExecutions(groupBy?: ExecutionGroupBy, sortBy?: ExecutionSortBy, direction?: ExecutionSortDirection): readonly ExecutionGroupedLane[];
    queryDsl(query: ExecutionDslQueryFilter | string): readonly ExecutionRecord[];
    bulkPurge(executionIds: readonly string[]): ExecutionBulkMutationResult;
    getStats(): ExecutionWorkspaceSnapshot;
    undo(): boolean;
    redo(): boolean;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
    getExecutor(): DeterministicCodeExecutor;
    getSubstrate(): BroccoliExecutionSubstrate;
}
