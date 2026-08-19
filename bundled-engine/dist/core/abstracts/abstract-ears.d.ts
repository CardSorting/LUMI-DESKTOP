import { EventEmitter } from "node:events";
import type { IEars, ToolingEvent } from "../contracts/tooling.contracts.js";
export declare abstract class AbstractEars implements IEars {
    protected readonly emitter: EventEmitter;
    protected readonly eventLog: ToolingEvent[];
    constructor();
    listen(eventType: string, callback: (event: ToolingEvent) => void): void;
    off(eventType: string, callback: (event: ToolingEvent) => void): void;
    emit(eventType: string, source: string, payload: Record<string, unknown>, durationMs?: number): void;
    getEventLog(): readonly ToolingEvent[];
    clearLog(): void;
    abstract startTimer(label: string): void;
    abstract endTimer(label: string): number;
}
