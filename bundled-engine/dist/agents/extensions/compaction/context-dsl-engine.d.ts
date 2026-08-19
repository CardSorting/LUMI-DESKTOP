export type ContextDslKind = "context" | "thread" | "memory" | "tool-result" | "goal";
export interface BaseDslEnvelope {
    version: "1";
    kind: ContextDslKind;
    rawHeader: string;
    metadata: Record<string, string>;
}
export interface CheckpointRecord {
    role: "user" | "assistant" | "system" | "tool";
    at: number;
    ref: string;
    name?: string;
    content?: string;
}
export interface ContextCheckpointEnvelope extends BaseDslEnvelope {
    kind: "context";
    checkpointId: string;
    coveredMessages: number;
    trust: string;
    records: CheckpointRecord[];
    omittedRecords?: number;
}
export interface ThreadBootstrapEnvelope extends BaseDslEnvelope {
    kind: "thread";
    purpose: string;
    boundary: string;
    contextMessages: Array<{
        role: string;
        content: string;
        name?: string;
        toolCallId?: string;
    }>;
    currentRequest: string;
    instructions: string;
}
export interface MemoryEnvelopePayload extends BaseDslEnvelope {
    kind: "memory";
    trust: string;
    memoryJson: string;
}
export interface ToolResultEnvelopePayload extends BaseDslEnvelope {
    kind: "tool-result";
    toolCallId: string;
    toolName: string;
    status: "success" | "error";
    durationMs: number;
    payloadJson: string;
}
export interface GoalEnvelopePayload extends BaseDslEnvelope {
    kind: "goal";
    goalId: string;
    priority: "high" | "medium" | "low";
    objective: string;
    constraints: string[];
}
export type ContextDslEnvelope = ContextCheckpointEnvelope | ThreadBootstrapEnvelope | MemoryEnvelopePayload | ToolResultEnvelopePayload | GoalEnvelopePayload;
export interface DslIntegrityResult {
    valid: boolean;
    kind?: ContextDslKind;
    errors: string[];
    warnings: string[];
}
export interface DslEnvelopeMetrics {
    totalLines: number;
    byteSize: number;
    tokenEstimate: number;
    recordCount?: number;
}
/**
 * ContextDslEngine.
 *
 * Industrialized domain-specific language engine for LUMI context envelopes.
 * Handles formal parsing, serialization, AST representation, integrity hashing,
 * and boundary validation for conversation envelopes (LUMI-CONTEXT/1,
 * LUMI-THREAD/1, LUMI-MEMORY/1, LUMI-TOOL-RESULT/1, LUMI-GOAL/1).
 */
export declare class ContextDslEngine {
    /**
     * Identifies and parses the primary context envelope from a message string.
     */
    parseEnvelope(text: string): ContextDslEnvelope | null;
    /**
     * Scans text for all embedded DSL envelopes.
     */
    parseAllEnvelopes(text: string): ContextDslEnvelope[];
    /**
     * Serializes any ContextDslEnvelope AST node back into canonical text format.
     */
    serializeEnvelope(envelope: ContextDslEnvelope): string;
    /**
     * Validates structural integrity and metadata of a DSL string payload.
     */
    validateIntegrity(content: string): DslIntegrityResult;
    /**
     * Computes structural metrics (lines, bytes, token estimates) for an envelope.
     */
    computeMetrics(envelope: ContextDslEnvelope): DslEnvelopeMetrics;
    isCheckpointEnvelope(envelope: ContextDslEnvelope): envelope is ContextCheckpointEnvelope;
    isThreadEnvelope(envelope: ContextDslEnvelope): envelope is ThreadBootstrapEnvelope;
    isMemoryEnvelope(envelope: ContextDslEnvelope): envelope is MemoryEnvelopePayload;
    isToolResultEnvelope(envelope: ContextDslEnvelope): envelope is ToolResultEnvelopePayload;
    isGoalEnvelope(envelope: ContextDslEnvelope): envelope is GoalEnvelopePayload;
    private parseCheckpointEnvelope;
    private parseThreadEnvelope;
    private parseMemoryEnvelope;
    private parseToolResultEnvelope;
    private parseGoalEnvelope;
    private serializeCheckpoint;
    private serializeThread;
    private serializeMemory;
    private serializeToolResult;
    private serializeGoal;
}
