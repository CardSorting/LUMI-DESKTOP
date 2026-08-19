import { ProtocolEars } from "../telemetry/ears.js";
import type { JsonRpcNotification, TerminalProgressFrame } from "../../../core/contracts/tooling.contracts.js";
/**
 * Reactive CLI terminal progress spinner & percent bar renderer.
 * Absorbed from packages/tui & packages/client via Non-Destructive Extension Pattern (Pass 8 / ADR-012).
 */
export declare class TerminalProgressRenderer {
    private readonly spinnerFrames;
    private currentFrameIndex;
    renderProgressBar(percent: number, width?: number): string;
    nextFrame(label: string, percent?: number): TerminalProgressFrame;
    reset(): void;
}
/**
 * Progress Streaming Protocol Ears Extension Class.
 * Adds reactive progress rendering and JSON-RPC progress notification streaming.
 */
export declare class ProgressStreamingEars extends ProtocolEars {
    readonly progressRenderer: TerminalProgressRenderer;
    constructor();
    emitProgress(label: string, percent?: number): JsonRpcNotification;
}
