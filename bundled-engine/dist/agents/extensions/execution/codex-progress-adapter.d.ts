import type { ThreadEvent } from "@openai/codex-sdk";
import type { EngineProgressEvent } from "../../../core/contracts/agent.contracts.js";
export interface CodexProgressAdapterOptions {
    cwd: string;
    model: string;
    onProgress?: (event: EngineProgressEvent) => void;
    now?: () => number;
    /** One-based retry attempt number for diagnostics. */
    attempt?: number;
    /** Keeps a retriable provider failure from terminating the overall turn. */
    deferFailure?: boolean;
    /** Shared turn-level sequencer; required when multiple attempts are visible. */
    nextSequence?: () => number;
    /** Stable logical turn identity shared across provider attempts. */
    turnActivityId?: string;
}
/**
 * Converts the Codex SDK event stream into a stable, safe activity lifecycle.
 * Provider item IDs are preserved inside attempt-scoped identities so UIs can
 * upsert lifecycle events without collisions across retries.
 */
export declare class CodexProgressAdapter {
    private readonly cwd;
    private readonly model;
    private readonly onProgress?;
    private readonly now;
    private readonly attempt;
    private readonly deferFailure;
    private readonly nextSequence?;
    private readonly turnActivityId;
    private readonly turnStartedAt;
    private readonly itemStartedAt;
    private readonly lastPayloadByActivity;
    private readonly changedFiles;
    private readonly countedCommands;
    private readonly countedTools;
    private sequence;
    private commandCount;
    private toolCount;
    private terminal;
    private reasoningDurationMs;
    private toolDurationMs;
    private peakInactivityMs;
    private heartbeatCount;
    constructor(options: CodexProgressAdapterOptions);
    start(): void;
    handle(event: ThreadEvent): void;
    cancel(message?: string): void;
    timeout(message?: string): void;
    fail(message: string, detail?: string): void;
    /**
     * Receives periodic watchdog telemetry pulses and emits real-time status
     * updates during quiet or long-running stream operations.
     */
    recordHeartbeat(idleMs: number, timeoutThresholdMs: number, phase: "REASONING" | "TOOL_EXECUTION"): void;
    private handleItem;
    private resolveItemStatus;
    private completeTurn;
    private finish;
    private finishAttempt;
    private emit;
    private safePath;
    private elapsedSinceTurnStart;
    private activityMetadata;
    private turnMetadata;
    private unwrapShellCommand;
    private describeCommandIntent;
    private describeToolAction;
    private formatDuration;
    private pluralize;
}
