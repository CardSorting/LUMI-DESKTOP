import { AbstractEars } from "../../../core/abstracts/abstract-ears.js";
import type { ToolingEvent, JsonRpcNotification } from "../../../core/contracts/tooling.contracts.js";
/**
 * Protocol Telemetry Ears Subclass.
 * Provides microsecond performance timers and JSON-RPC 2.0 telemetry formatting.
 */
export declare class ProtocolEars extends AbstractEars {
    protected readonly timers: Map<string, number>;
    constructor();
    startTimer(label: string): void;
    endTimer(label: string): number;
    formatJsonRpcEvent(event: ToolingEvent): JsonRpcNotification;
}
export { ProtocolEars as Ears };
