import { AbstractSessionStore } from "../../../core/abstracts/abstract-session-store.js";
import type { GameStateSnapshot, SessionMessage, SlabBufferSnapshot } from "../../../core/contracts/session.contracts.js";
import { SessionCompactor, type ContextCompactionPolicy, type ContextCompactionReport } from "../compaction/session-compactor.js";
import type { SessionVfs } from "../vfs/session-vfs.js";
import type { SessionMemoryStore } from "../memory/session-memory-store.js";
import type { ModelResolver } from "../../../agents/extensions/resolution/model-resolver.js";
import { BroccoliTaskStateEngine } from "./broccolidb-task-state.js";
export declare class PersistentSessionStore extends AbstractSessionStore {
    private readonly arena;
    private readonly coalescer;
    private transcript;
    private readonly transcriptIndex;
    private contextGeneration;
    readonly taskStateEngine: BroccoliTaskStateEngine;
    constructor(initialMessages?: SessionMessage[], arenaCapacityBytes?: number);
    addMessage(message: Omit<SessionMessage, "timestamp">): SessionMessage;
    clear(): void;
    compact(compactor: SessionCompactor, policy?: ContextCompactionPolicy): ContextCompactionReport;
    fork(): PersistentSessionStore;
    exportJsonl(): string;
    importJsonl(jsonlData: string): void;
    saveToFile(filePath: string): Promise<void>;
    coalesceSaveToFile(filePath: string, debounceMs?: number): void;
    flushSaveToFile(filePath: string): Promise<boolean>;
    loadFromFile(filePath: string): Promise<void>;
    getSlabSnapshot(): SlabBufferSnapshot;
    resetSlab(): void;
    /** Active provider context, which may contain a rolling checkpoint. */
    getActiveMessages(): readonly SessionMessage[];
    /** Full-fidelity history retained independently from lossy active context. */
    getTranscript(): readonly SessionMessage[];
    resolveTranscriptReference(reference: string): SessionMessage | undefined;
    /** Changes only when provider context must be rehydrated into a fresh thread. */
    getContextGeneration(): number;
    createSnapshot(frameIndex: number, sessionVfs?: SessionVfs, sessionMemoryStore?: SessionMemoryStore, modelResolver?: ModelResolver): GameStateSnapshot;
    rewindToSnapshot(snapshot: GameStateSnapshot): void;
    private parseMessage;
    private rebuildArena;
    private rebuildTranscriptIndex;
}
export { PersistentSessionStore as SessionStore };
