/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 127: Zero-Dependency Broccoli Streaming Tool Executor
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/agent-context/StreamingToolExecutor.ts).
 * Manages tool execution phase transitions (queued -> validating -> running -> completed/failed/timeout),
 * native timeout cancellation via AbortController, and progress callbacks. Zero external npm dependencies.
 */
export class BroccoliStreamingToolExecutor {
    defaultTimeoutMs;
    onProgress;
    constructor(options = {}) {
        this.defaultTimeoutMs = options.defaultTimeoutMs ?? 30_000;
        this.onProgress = options.onProgress;
    }
    notifyProgress(toolUseId, toolName, phase, startTime, message) {
        if (this.onProgress) {
            this.onProgress({
                toolUseId,
                toolName,
                phase,
                elapsedMs: Date.now() - startTime,
                message,
            });
        }
    }
    /**
     * Executes a tool with streaming progress tracking and timeout control.
     */
    async executeWithLifecycle(toolUseId, toolName, executeFn, timeoutMs) {
        const startTime = Date.now();
        const effectiveTimeoutMs = timeoutMs ?? this.defaultTimeoutMs;
        this.notifyProgress(toolUseId, toolName, "queued", startTime, "Tool queued for execution");
        const controller = new AbortController();
        let timeoutTimer;
        const timeoutPromise = new Promise((_, reject) => {
            timeoutTimer = setTimeout(() => {
                controller.abort();
                this.notifyProgress(toolUseId, toolName, "timeout", startTime, `Tool execution timed out after ${effectiveTimeoutMs}ms`);
                reject(new Error(`Tool Execution Timeout: Tool '${toolName}' (ID: ${toolUseId}) exceeded ${effectiveTimeoutMs}ms limit`));
            }, effectiveTimeoutMs);
        });
        try {
            this.notifyProgress(toolUseId, toolName, "validating", startTime, "Validating parameters");
            this.notifyProgress(toolUseId, toolName, "running", startTime, "Executing tool function");
            const result = await Promise.race([executeFn(controller.signal), timeoutPromise]);
            this.notifyProgress(toolUseId, toolName, "completed", startTime, "Tool execution completed successfully");
            return result;
        }
        catch (err) {
            const errorMsg = err instanceof Error ? err.message : String(err);
            this.notifyProgress(toolUseId, toolName, "failed", startTime, errorMsg);
            throw err;
        }
        finally {
            if (timeoutTimer)
                clearTimeout(timeoutTimer);
        }
    }
}
