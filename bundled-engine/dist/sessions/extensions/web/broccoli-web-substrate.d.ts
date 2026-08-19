/**
 * broccoli-web-substrate.ts
 *
 * In-memory Broccolidb substrate for cached web searches, extracted documents,
 * and domain security policies (Phase 82 / ADR-034).
 */
import type { WebContentExtraction, WebSearchResult, WebWorkspaceSnapshot } from "../../../core/contracts/web.contracts.js";
export declare class BroccoliWebSubstrate {
    private searchCache;
    private pageCache;
    private blockedDomains;
    private totalSearches;
    private totalExtractions;
    constructor();
    /**
     * Caches a search result by query.
     */
    cacheSearch(query: string, result: WebSearchResult): void;
    /**
     * Retrieves a cached search result.
     */
    getCachedSearch(query: string): WebSearchResult | undefined;
    /**
     * Caches extracted web content by URL.
     */
    cachePage(url: string, extraction: WebContentExtraction): void;
    /**
     * Retrieves cached extracted page content.
     */
    getCachedPage(url: string): WebContentExtraction | undefined;
    /**
     * Lists all cached web extractions.
     */
    listCachedPages(): readonly WebContentExtraction[];
    /**
     * Adds a domain to the blocked domain list.
     */
    blockDomain(domain: string): void;
    /**
     * Removes a domain from the blocked domain list.
     */
    unblockDomain(domain: string): void;
    /**
     * Checks whether a domain is blocked.
     */
    isDomainBlocked(domain: string): boolean;
    /**
     * Lists all blocked domains.
     */
    listBlockedDomains(): readonly string[];
    /**
     * Exports full state snapshot.
     */
    exportSnapshot(): WebWorkspaceSnapshot;
    /**
     * Restores state from a snapshot.
     */
    importSnapshot(snapshot: WebWorkspaceSnapshot): void;
    /**
     * Resets substrate caches.
     */
    clear(): void;
}
