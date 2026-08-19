/**
 * [LAYER: AGENTS EXTENSION]
 * Pass 146: Zero-Dependency Broccoli Intent Tracer
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/agent-context/IntentTracer.ts).
 * Tracks high-level agent intentions across tool execution phases (startIntent, endIntent, failIntent),
 * measuring latency statistics, capability counts, and active intent maps. Zero external npm dependencies.
 */
export interface CapabilityIntent {
    intentId: string;
    capabilityName: string;
    sessionId: string;
    startedAt: number;
    correlationId?: string;
    agentId?: string;
    taskId?: string;
    priority?: "low" | "normal" | "high" | "critical";
    durability?: "ephemeral" | "buffered" | "durable";
}
export interface IntentTrace {
    intentId: string;
    capabilityName: string;
    sessionId: string;
    durationMs: number;
    status: "completed" | "failed";
    error?: string;
    endedAt: number;
}
export interface IntentTracerHealth {
    totalIntents: number;
    completedIntents: number;
    failedIntents: number;
    activeIntentsCount: number;
    meanLatencyMs: number;
}
export declare class BroccoliIntentTracer {
    private readonly buffer;
    private readonly activeIntents;
    private totalIntents;
    private completedIntents;
    private failedIntents;
    private totalLatencyMs;
    private readonly maxBuffer;
    constructor(maxBuffer?: number);
    /**
     * Starts tracking a new capability intent.
     */
    startIntent(params: {
        capabilityName: string;
        sessionId: string;
        correlationId?: string;
        agentId?: string;
        taskId?: string;
        priority?: "low" | "normal" | "high" | "critical";
        durability?: "ephemeral" | "buffered" | "durable";
    }): CapabilityIntent;
    /**
     * Completes an active intent.
     */
    endIntent(intentId: string): IntentTrace | undefined;
    /**
     * Fails an active intent with an error.
     */
    failIntent(intentId: string, error: string): IntentTrace | undefined;
    private pushBuffer;
    /**
     * Returns current health and performance metrics for the intent tracer.
     */
    getHealth(): IntentTracerHealth;
}
