/**
 * web-intelligence-supervisor.ts
 *
 * Master Web Intelligence Supervisor coordinating SSRF firewall protection,
 * search query ranking, semantic content extraction, and readability filters (Phase 82 / ADR-034).
 */
import type { WebContentExtraction, WebExtractionFormat, WebSearchResult, UrlSecurityVerdict } from "../../../core/contracts/web.contracts.js";
import { DeterministicWebEngine } from "../../../tooling/extensions/web/deterministic-web-engine.js";
import { BroccoliWebSubstrate } from "../../../sessions/extensions/web/broccoli-web-substrate.js";
export declare class WebIntelligenceSupervisor {
    private engine;
    private substrate;
    constructor(engine: DeterministicWebEngine, substrate: BroccoliWebSubstrate);
    /**
     * Evaluates whether a URL is secure against SSRF and domain policy blocks.
     */
    verifyUrl(url: string): UrlSecurityVerdict;
    /**
     * Executes a web search query using cached entries or deterministic index.
     */
    search(query: string, limit?: number): WebSearchResult;
    /**
     * Extracts clean semantic content from HTML markup or URL.
     */
    extractContent(url: string, htmlContent?: string, format?: WebExtractionFormat): {
        success: boolean;
        extraction?: WebContentExtraction;
        error?: string;
    };
    /**
     * Blocks a domain from being accessed by the agent.
     */
    blockDomain(domain: string): void;
    /**
     * Unblocks a domain.
     */
    unblockDomain(domain: string): void;
    /**
     * Returns statistics about searches, extractions, and blocked domains.
     */
    getStats(): {
        totalSearches: number;
        totalExtractions: number;
        blockedDomainsCount: number;
    };
}
