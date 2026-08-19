import type { IBroccoliSearchSubstrate, IndexedMessageRecord } from "../../../core/contracts/search.contracts.js";
/**
 * In-Memory Broccolidb Search Substrate & Inverted Index.
 *
 * Stores message records and maintains an in-memory inverted index of terms
 * to posting lists in zero-GC memory structures with sub-microsecond lookup latency.
 */
export declare class BroccoliSearchSubstrate implements IBroccoliSearchSubstrate {
    private readonly records;
    private readonly invertedIndex;
    private readonly sessionIndex;
    get totalDocuments(): number;
    indexMessage(record: IndexedMessageRecord): void;
    getMessage(recordId: string): IndexedMessageRecord | undefined;
    listMessages(sessionId?: string): readonly IndexedMessageRecord[];
    getPostings(term: string): readonly string[];
    getAllTerms(): readonly string[];
    clear(): void;
}
