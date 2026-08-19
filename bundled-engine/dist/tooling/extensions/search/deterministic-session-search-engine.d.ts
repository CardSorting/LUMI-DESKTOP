import type { IBroccoliSearchSubstrate, IDeterministicSessionSearchEngine, IFtsQuerySanitizer, IndexedMessageRecord, SearchMatchSnippet, SearchQueryOptions } from "../../../core/contracts/search.contracts.js";
/**
 * Deterministic Session Search Engine with BM25 & Trigram Relevance Scoring.
 */
export declare class DeterministicSessionSearchEngine implements IDeterministicSessionSearchEngine {
    private readonly substrate;
    private readonly sanitizer;
    constructor(substrate: IBroccoliSearchSubstrate, sanitizer: IFtsQuerySanitizer);
    indexMessage(record: IndexedMessageRecord): void;
    search(options: SearchQueryOptions): readonly SearchMatchSnippet[];
}
