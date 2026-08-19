/**
 * deterministic-code-executor.ts
 *
 * Deterministic Sandboxed Code Execution, Runbook Scripting & Programmatic Tool Calling Engine
 * with zero-GC lifecycle, AST/security policy enforcement, and sub-millisecond execution (Phase 82 / ADR-034).
 */
import type { CodeExecutionLanguage, ExecutionRecord, ExecutionWorkspaceSnapshot, ProgrammaticToolCall, SandboxContext } from "../../../core/contracts/execution.contracts.js";
export declare class DeterministicCodeExecutor {
    private readonly records;
    private readonly toolCalls;
    constructor();
    /**
     * Generates a deterministic execution ID.
     */
    generateExecutionId(code: string, timestamp?: number): string;
    /**
     * Executes a code snippet within a bounded sandbox environment.
     */
    executeCode(code: string, language?: CodeExecutionLanguage, context?: Partial<SandboxContext>, toolHandler?: (name: string, args: Record<string, unknown>) => Promise<unknown>): Promise<ExecutionRecord>;
    getExecution(id: string): ExecutionRecord | undefined;
    bulkPurgeRecords(ids: readonly string[]): void;
    listExecutions(limit?: number): readonly ExecutionRecord[];
    listToolCalls(limit?: number): readonly ProgrammaticToolCall[];
    exportSnapshot(): ExecutionWorkspaceSnapshot;
    importSnapshot(snapshot: ExecutionWorkspaceSnapshot): void;
    clear(): void;
}
