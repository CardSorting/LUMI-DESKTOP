export interface DispatcherConfig {
    proxyUrl?: string;
    customHeaders: Record<string, string>;
    timeoutMs: number;
}
/**
 * Pass 95: HTTP Dispatcher Overlay
 * Ingests custom HTTP dispatcher & proxy header management concepts from `packages/coding-agent/src/core/http-dispatcher.ts`.
 * Applies proxy configuration and custom HTTP headers to outbound API requests.
 */
export declare class HttpDispatcherOverlay {
    private config;
    constructor(proxyUrl?: string, customHeaders?: Record<string, string>);
    configureDispatcher(proxyUrl?: string, customHeaders?: Record<string, string>): DispatcherConfig;
    applyHeaders(headers?: Record<string, string>): Record<string, string>;
    getDispatcherConfig(): DispatcherConfig;
}
