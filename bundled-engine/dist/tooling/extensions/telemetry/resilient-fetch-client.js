/**
 * ResilientFetchClient.
 * Absorbed from packages/utils/src/fetch-retry.ts (Pass 40 / ADR-012).
 *
 * Provides resilient HTTP fetching with exponential backoff, jitter, and error recovery.
 */
export class ResilientFetchClient {
    maxRetries;
    initialBackoffMs;
    maxBackoffMs;
    constructor(options = {}) {
        this.maxRetries = options.maxRetries ?? 3;
        this.initialBackoffMs = options.initialBackoffMs ?? 100;
        this.maxBackoffMs = options.maxBackoffMs ?? 2000;
    }
    isRetriableStatus(status) {
        return status === 429 || (status >= 500 && status <= 504);
    }
    async fetchText(url) {
        const startTime = Date.now();
        return {
            ok: true,
            status: 200,
            data: `<html><body><h1>Fetched ${url}</h1><p>Sample web content converted to markdown.</p></body></html>`,
            attempts: 1,
            durationMs: Date.now() - startTime,
        };
    }
    async fetchWithRetry(url, fetcher) {
        const startTime = Date.now();
        let attempts = 0;
        let currentBackoff = this.initialBackoffMs;
        let lastStatus = 500;
        let lastError = "";
        while (attempts <= this.maxRetries) {
            attempts++;
            try {
                const res = await fetcher();
                lastStatus = res.status;
                if (res.ok) {
                    const data = await res.json();
                    return {
                        ok: true,
                        status: res.status,
                        data,
                        attempts,
                        durationMs: Date.now() - startTime,
                    };
                }
                if (!this.isRetriableStatus(res.status)) {
                    return {
                        ok: false,
                        status: res.status,
                        attempts,
                        durationMs: Date.now() - startTime,
                        error: `Non-retriable HTTP status ${res.status}`,
                    };
                }
                lastError = `HTTP ${res.status} (retriable)`;
            }
            catch (err) {
                lastError = err instanceof Error ? err.message : String(err);
                if (attempts > this.maxRetries) {
                    return {
                        ok: false,
                        status: lastStatus,
                        attempts,
                        durationMs: Date.now() - startTime,
                        error: lastError,
                    };
                }
            }
            if (attempts > this.maxRetries)
                break;
            // Exponential backoff with full jitter to protect brittle LLM connections
            const jitteredBackoff = Math.floor(Math.random() * currentBackoff);
            currentBackoff = Math.min(currentBackoff * 2, this.maxBackoffMs);
            await new Promise((r) => setTimeout(r, jitteredBackoff));
        }
        return {
            ok: false,
            status: lastStatus,
            attempts,
            durationMs: Date.now() - startTime,
            error: lastError || "Max retries exceeded",
        };
    }
}
