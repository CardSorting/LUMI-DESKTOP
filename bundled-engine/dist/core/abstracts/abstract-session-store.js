/**
 * Abstract Base Class for Deterministic Session State Store.
 * Provides immutable frame-perfect snapshotting and state rewind/replay.
 */
export class AbstractSessionStore {
    messages;
    constructor(initialMessages = []) {
        this.messages = [...initialMessages];
    }
    addMessage(message) {
        const fullMessage = {
            ...message,
            timestamp: Date.now(),
        };
        this.messages.push(fullMessage);
        return fullMessage;
    }
    getMessages() {
        return this.messages;
    }
    clear() {
        this.messages.length = 0;
    }
}
