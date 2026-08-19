/**
 * broccoli-web-substrate.ts
 *
 * In-memory Broccolidb substrate for cached web searches, extracted documents,
 * and domain security policies (Phase 82 / ADR-034).
 */
export class BroccoliWebSubstrate {
    searchCache;
    pageCache;
    blockedDomains;
    totalSearches;
    totalExtractions;
    constructor() {
        this.searchCache = new Map();
        this.pageCache = new Map();
        this.blockedDomains = new Set();
        this.totalSearches = 0;
        this.totalExtractions = 0;
    }
    /**
     * Caches a search result by query.
     */
    cacheSearch(query, result) {
        this.searchCache.set(query.toLowerCase().trim(), result);
        this.totalSearches++;
    }
    /**
     * Retrieves a cached search result.
     */
    getCachedSearch(query) {
        return this.searchCache.get(query.toLowerCase().trim());
    }
    /**
     * Caches extracted web content by URL.
     */
    cachePage(url, extraction) {
        this.pageCache.set(url.trim(), extraction);
        this.totalExtractions++;
    }
    /**
     * Retrieves cached extracted page content.
     */
    getCachedPage(url) {
        return this.pageCache.get(url.trim());
    }
    /**
     * Lists all cached web extractions.
     */
    listCachedPages() {
        return Array.from(this.pageCache.values());
    }
    /**
     * Adds a domain to the blocked domain list.
     */
    blockDomain(domain) {
        this.blockedDomains.add(domain.toLowerCase().trim());
    }
    /**
     * Removes a domain from the blocked domain list.
     */
    unblockDomain(domain) {
        this.blockedDomains.delete(domain.toLowerCase().trim());
    }
    /**
     * Checks whether a domain is blocked.
     */
    isDomainBlocked(domain) {
        const clean = domain.toLowerCase().trim();
        if (this.blockedDomains.has(clean))
            return true;
        for (const b of this.blockedDomains) {
            if (clean.endsWith(`.${b}`))
                return true;
        }
        return false;
    }
    /**
     * Lists all blocked domains.
     */
    listBlockedDomains() {
        return Array.from(this.blockedDomains);
    }
    /**
     * Exports full state snapshot.
     */
    exportSnapshot() {
        return {
            searchCacheSize: this.searchCache.size,
            pageCacheSize: this.pageCache.size,
            totalSearches: this.totalSearches,
            totalExtractions: this.totalExtractions,
            timestamp: Date.now(),
        };
    }
    /**
     * Restores state from a snapshot.
     */
    importSnapshot(snapshot) {
        this.totalSearches = snapshot.totalSearches;
        this.totalExtractions = snapshot.totalExtractions;
    }
    /**
     * Resets substrate caches.
     */
    clear() {
        this.searchCache.clear();
        this.pageCache.clear();
        this.blockedDomains.clear();
        this.totalSearches = 0;
        this.totalExtractions = 0;
    }
}
