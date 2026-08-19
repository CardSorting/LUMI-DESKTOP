export interface StreamChunkEvent {
    type: "text_delta" | "tool_call_delta" | "finish";
    deltaText?: string;
    frameIndex: number;
    timestamp: number;
}
/**
 * StreamEventFormatter.
 * Absorbed from packages/agent/src/stream-fn.ts (Pass 29 / ADR-012).
 *
 * Formats response text stream chunks into standardized SSE / JSON-RPC event envelopes.
 */
export declare class StreamEventFormatter {
    formatTextDelta(text: string, frameIndex: number): StreamChunkEvent;
    formatFinishEvent(frameIndex: number): StreamChunkEvent;
    toSseString(event: StreamChunkEvent): string;
}
