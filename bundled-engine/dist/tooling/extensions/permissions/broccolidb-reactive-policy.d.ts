/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 173: Zero-Dependency Broccoli Reactive Policy Observer
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/src/core/policy/ReactivePolicyObserver.ts.
 * Monitors real-time tool execution streams, inspecting file mutation payloads to provide proactive
 * Joy-Zoning warnings (cross-layer imports, I/O in domain) before write execution completes. Zero external npm dependencies.
 */
import { BroccoliJoyZoningEngine } from "./broccolidb-joy-zoning.js";
export interface ToolExecutionPayload {
    name: string;
    params?: {
        path?: string;
        content?: string;
        diff?: string;
    };
}
export interface ReactiveObservationResult {
    warning?: string;
    interrupt?: boolean;
}
export declare class BroccoliReactivePolicyObserver {
    private readonly joyEngine;
    constructor(joyEngine?: BroccoliJoyZoningEngine);
    /**
     * Scans a tool execution payload for proactive Joy-Zoning layer violations.
     */
    observeToolExecution(payload: ToolExecutionPayload, isPlanMode?: boolean): ReactiveObservationResult;
}
