/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 127: Zero-Dependency Broccoli Streaming Tool Executor
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/agent-context/StreamingToolExecutor.ts).
 * Manages tool execution phase transitions (queued -> validating -> running -> completed/failed/timeout),
 * native timeout cancellation via AbortController, and progress callbacks. Zero external npm dependencies.
 */
export type ToolExecutionPhase = "queued" | "validating" | "running" | "completed" | "failed" | "timeout";
export interface ToolExecutionProgress {
    toolUseId: string;
    toolName: string;
    phase: ToolExecutionPhase;
    elapsedMs: number;
    message?: string;
}
export interface StreamingToolExecutorOptions {
    defaultTimeoutMs?: number;
    onProgress?: (progress: ToolExecutionProgress) => void;
}
export declare class BroccoliStreamingToolExecutor {
    private readonly defaultTimeoutMs;
    private readonly onProgress?;
    constructor(options?: StreamingToolExecutorOptions);
    private notifyProgress;
    /**
     * Executes a tool with streaming progress tracking and timeout control.
     */
    executeWithLifecycle<T>(toolUseId: string, toolName: string, executeFn: (signal: AbortSignal) => Promise<T>, timeoutMs?: number): Promise<T>;
}
