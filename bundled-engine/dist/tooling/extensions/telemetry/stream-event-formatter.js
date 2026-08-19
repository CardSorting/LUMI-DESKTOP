/**
 * StreamEventFormatter.
 * Absorbed from packages/agent/src/stream-fn.ts (Pass 29 / ADR-012).
 *
 * Formats response text stream chunks into standardized SSE / JSON-RPC event envelopes.
 */
export class StreamEventFormatter {
    formatTextDelta(text, frameIndex) {
        return {
            type: "text_delta",
            deltaText: text,
            frameIndex,
            timestamp: Date.now(),
        };
    }
    formatFinishEvent(frameIndex) {
        return {
            type: "finish",
            frameIndex,
            timestamp: Date.now(),
        };
    }
    toSseString(event) {
        return `data: ${JSON.stringify(event)}\n\n`;
    }
}
