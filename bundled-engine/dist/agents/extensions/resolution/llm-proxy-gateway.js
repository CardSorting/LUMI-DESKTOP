/**
 * LlmProxyGateway.
 * Absorbed from packages/agent/src/proxy.ts (Pass 28 / ADR-012).
 *
 * Manages custom proxy base URLs, request header injection, and connection timeout guardrails.
 */
export class LlmProxyGateway {
    config = null;
    configureProxy(config) {
        this.config = config;
    }
    getProxyConfig() {
        return this.config;
    }
    getEffectiveEndpoint(provider, defaultUrl) {
        if (!this.config) {
            return {
                url: defaultUrl,
                headers: {},
                timeoutMs: 30_000,
            };
        }
        const headers = { ...(this.config.customHeaders ?? {}) };
        if (this.config.apiKey) {
            headers["Authorization"] = `Bearer ${this.config.apiKey}`;
        }
        return {
            url: this.config.baseUrl,
            headers,
            timeoutMs: this.config.timeoutMs ?? 30_000,
        };
    }
}
