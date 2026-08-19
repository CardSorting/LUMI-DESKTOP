/**
 * [LAYER: SESSIONS EXTENSION]
 * Pass 148: Zero-Dependency Broccoli CAS Scratchpad Service
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/agent-context/ScratchpadService.ts).
 * Provides CAS-deduplicated durable task scratchpads with file-based atomic lock handling. Zero external npm dependencies.
 */
export interface ScratchpadRecord {
    taskId: string;
    content: string;
    hash: string;
    updatedAt: number;
}
export declare class BroccoliCASScratchpadService {
    private readonly scratchDir;
    private readonly lockDir;
    private readonly cache;
    constructor(workspaceRoot?: string);
    /**
     * Computes normalized SHA-256 CAS hash for content deduplication.
     */
    computeHash(content: string): string;
    /**
     * Ensures storage and lock directories exist on disk.
     */
    ensureDirs(): Promise<void>;
    /**
     * Acquires a file-based lock for atomic scratchpad mutations.
     */
    acquireLock(key: string): Promise<string>;
    /**
     * Releases an acquired file lock.
     */
    releaseLock(lockPath: string): Promise<void>;
    /**
     * Writes content to a task scratchpad using CAS deduplication.
     */
    writeScratchpad(taskId: string, content: string): Promise<ScratchpadRecord>;
    /**
     * Reads task scratchpad content from disk or cache.
     */
    readScratchpad(taskId: string): Promise<ScratchpadRecord | null>;
}
