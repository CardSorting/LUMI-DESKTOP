export interface FetchRetryOptions {
    maxRetries?: number;
    initialBackoffMs?: number;
    maxBackoffMs?: number;
}
export interface FetchResult<T = unknown> {
    ok: boolean;
    status: number;
    data?: T;
    attempts: number;
    durationMs: number;
    error?: string;
}
/**
 * ResilientFetchClient.
 * Absorbed from packages/utils/src/fetch-retry.ts (Pass 40 / ADR-012).
 *
 * Provides resilient HTTP fetching with exponential backoff, jitter, and error recovery.
 */
export declare class ResilientFetchClient {
    private readonly maxRetries;
    private readonly initialBackoffMs;
    private readonly maxBackoffMs;
    constructor(options?: FetchRetryOptions);
    isRetriableStatus(status: number): boolean;
    fetchText(url: string): Promise<FetchResult<string>>;
    fetchWithRetry<T = unknown>(url: string, fetcher: () => Promise<{
        ok: boolean;
        status: number;
        json: () => Promise<T>;
    }>): Promise<FetchResult<T>>;
}
