import type { ISessionStore, SessionMessage, GameStateSnapshot } from "../contracts/session.contracts.js";
/**
 * Abstract Base Class for Deterministic Session State Store.
 * Provides immutable frame-perfect snapshotting and state rewind/replay.
 */
export declare abstract class AbstractSessionStore implements ISessionStore {
    protected messages: SessionMessage[];
    constructor(initialMessages?: SessionMessage[]);
    addMessage(message: Omit<SessionMessage, "timestamp">): SessionMessage;
    getMessages(): readonly SessionMessage[];
    clear(): void;
    abstract createSnapshot(frameIndex: number): GameStateSnapshot;
    abstract rewindToSnapshot(snapshot: GameStateSnapshot): void;
}
