import { ResilientFetchClient } from "../telemetry/resilient-fetch-client.js";
/**
 * UrlContentFetcher.
 * Absorbed from packages/codemarie/src/services/browser/UrlContentFetcher.ts (Pass 79 / ADR-012).
 *
 * Fetches web URL contents and converts HTML markup into clean markdown formatting.
 */
export declare class UrlContentFetcher {
    private readonly fetchClient;
    constructor(fetchClient?: ResilientFetchClient);
    fetchMarkdown(url: string): Promise<{
        success: boolean;
        markdown?: string;
        error?: string;
    }>;
    private convertHtmlToMarkdown;
}
