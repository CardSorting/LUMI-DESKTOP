import { EventEmitter } from "node:events";
export class AbstractEars {
    emitter;
    eventLog;
    constructor() {
        this.emitter = new EventEmitter();
        this.eventLog = [];
    }
    listen(eventType, callback) {
        this.emitter.on(eventType, callback);
    }
    off(eventType, callback) {
        this.emitter.off(eventType, callback);
    }
    emit(eventType, source, payload, durationMs) {
        const event = {
            type: eventType,
            source,
            payload,
            timestamp: Date.now(),
            durationMs,
        };
        this.eventLog.push(event);
        this.emitter.emit(eventType, event);
    }
    getEventLog() {
        return this.eventLog;
    }
    clearLog() {
        this.eventLog.length = 0;
    }
}
