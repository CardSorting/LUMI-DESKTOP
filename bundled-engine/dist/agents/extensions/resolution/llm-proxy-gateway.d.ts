export interface ProxyEndpointConfig {
    baseUrl: string;
    apiKey?: string;
    customHeaders?: Record<string, string>;
    timeoutMs?: number;
}
/**
 * LlmProxyGateway.
 * Absorbed from packages/agent/src/proxy.ts (Pass 28 / ADR-012).
 *
 * Manages custom proxy base URLs, request header injection, and connection timeout guardrails.
 */
export declare class LlmProxyGateway {
    private config;
    configureProxy(config: ProxyEndpointConfig | null): void;
    getProxyConfig(): ProxyEndpointConfig | null;
    getEffectiveEndpoint(provider: string, defaultUrl: string): {
        url: string;
        headers: Record<string, string>;
        timeoutMs: number;
    };
}
