/**
 * deterministic-web-engine.ts
 *
 * High-performance zero-GC in-memory SSRF firewall, semantic HTML-to-Markdown extractor,
 * and deterministic BM25 search index for the Web Intelligence Subsystem (Phase 82 / ADR-034).
 */
import type { WebContentExtraction, WebExtractionFormat, WebSearchResult, UrlSecurityVerdict } from "../../../core/contracts/web.contracts.js";
export declare class DeterministicWebEngine {
    private static readonly DISALLOWED_SCHEMES;
    private static readonly METADATA_HOSTS;
    constructor();
    /**
     * Evaluates whether a URL is secure and compliant with SSRF firewall guardrails.
     */
    evaluateUrlSecurity(rawUrl: string): UrlSecurityVerdict;
    /**
     * Checks if an IP or hostname is private/loopback/link-local/internal.
     */
    isPrivateOrReservedHost(host: string): boolean;
    /**
     * Zero-GC semantic HTML-to-Markdown extractor stripping scripts, styles, navigation, and noise.
     */
    extractSemanticContent(html: string, url?: string, format?: WebExtractionFormat): WebContentExtraction;
    /**
     * Deterministic BM25 ranker over a corpus of documents for offline search execution.
     */
    performDeterministicSearch(query: string, corpus: readonly WebContentExtraction[], limit?: number): WebSearchResult;
}
