/**
 * [LAYER: AGENTS EXTENSION]
 * Pass 146: Zero-Dependency Broccoli Intent Tracer
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/agent-context/IntentTracer.ts).
 * Tracks high-level agent intentions across tool execution phases (startIntent, endIntent, failIntent),
 * measuring latency statistics, capability counts, and active intent maps. Zero external npm dependencies.
 */
import { randomUUID } from "node:crypto";
export class BroccoliIntentTracer {
    buffer = [];
    activeIntents = new Map();
    totalIntents = 0;
    completedIntents = 0;
    failedIntents = 0;
    totalLatencyMs = 0;
    maxBuffer;
    constructor(maxBuffer = 500) {
        this.maxBuffer = maxBuffer;
    }
    /**
     * Starts tracking a new capability intent.
     */
    startIntent(params) {
        const intentId = randomUUID();
        const intent = {
            intentId,
            capabilityName: params.capabilityName,
            sessionId: params.sessionId,
            startedAt: Date.now(),
            correlationId: params.correlationId,
            agentId: params.agentId,
            taskId: params.taskId,
            priority: params.priority,
            durability: params.durability,
        };
        this.activeIntents.set(intentId, intent);
        this.totalIntents++;
        return intent;
    }
    /**
     * Completes an active intent.
     */
    endIntent(intentId) {
        const active = this.activeIntents.get(intentId);
        if (!active)
            return undefined;
        this.activeIntents.delete(intentId);
        const now = Date.now();
        const durationMs = now - active.startedAt;
        this.completedIntents++;
        this.totalLatencyMs += durationMs;
        const trace = {
            intentId,
            capabilityName: active.capabilityName,
            sessionId: active.sessionId,
            durationMs,
            status: "completed",
            endedAt: now,
        };
        this.pushBuffer(trace);
        return trace;
    }
    /**
     * Fails an active intent with an error.
     */
    failIntent(intentId, error) {
        const active = this.activeIntents.get(intentId);
        if (!active)
            return undefined;
        this.activeIntents.delete(intentId);
        const now = Date.now();
        const durationMs = now - active.startedAt;
        this.failedIntents++;
        this.totalLatencyMs += durationMs;
        const trace = {
            intentId,
            capabilityName: active.capabilityName,
            sessionId: active.sessionId,
            durationMs,
            status: "failed",
            error,
            endedAt: now,
        };
        this.pushBuffer(trace);
        return trace;
    }
    pushBuffer(trace) {
        this.buffer.push(trace);
        if (this.buffer.length > this.maxBuffer) {
            this.buffer.shift();
        }
    }
    /**
     * Returns current health and performance metrics for the intent tracer.
     */
    getHealth() {
        const totalFinished = this.completedIntents + this.failedIntents;
        const meanLatencyMs = totalFinished > 0 ? this.totalLatencyMs / totalFinished : 0;
        return {
            totalIntents: this.totalIntents,
            completedIntents: this.completedIntents,
            failedIntents: this.failedIntents,
            activeIntentsCount: this.activeIntents.size,
            meanLatencyMs,
        };
    }
}
