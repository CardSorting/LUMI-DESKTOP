/**
 * Pass 95: HTTP Dispatcher Overlay
 * Ingests custom HTTP dispatcher & proxy header management concepts from `packages/coding-agent/src/core/http-dispatcher.ts`.
 * Applies proxy configuration and custom HTTP headers to outbound API requests.
 */
export class HttpDispatcherOverlay {
    config;
    constructor(proxyUrl, customHeaders = {}) {
        this.config = {
            proxyUrl,
            customHeaders: { ...customHeaders },
            timeoutMs: 30000,
        };
    }
    configureDispatcher(proxyUrl, customHeaders = {}) {
        if (proxyUrl !== undefined) {
            this.config.proxyUrl = proxyUrl;
        }
        this.config.customHeaders = {
            ...this.config.customHeaders,
            ...customHeaders,
        };
        return { ...this.config };
    }
    applyHeaders(headers = {}) {
        return {
            ...headers,
            ...this.config.customHeaders,
        };
    }
    getDispatcherConfig() {
        return {
            ...this.config,
            customHeaders: { ...this.config.customHeaders },
        };
    }
}
