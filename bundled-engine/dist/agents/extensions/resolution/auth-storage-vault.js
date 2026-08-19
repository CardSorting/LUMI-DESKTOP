/**
 * Pass 97: Auth Storage Vault
 * Ingests runtime authentication credential storage & OAuth token vault concepts from `packages/coding-agent/src/core/auth-storage.ts`.
 * Manages in-memory provider tokens, API keys, and authorization credentials safely.
 */
export class AuthStorageVault {
    vault;
    constructor() {
        this.vault = new Map();
    }
    setToken(provider, token) {
        const record = {
            provider: provider.toLowerCase(),
            token,
            updatedAt: Date.now(),
        };
        this.vault.set(provider.toLowerCase(), record);
        return record;
    }
    getToken(provider) {
        return this.vault.get(provider.toLowerCase())?.token;
    }
    hasToken(provider) {
        const record = this.vault.get(provider.toLowerCase());
        return record !== undefined && record.token.trim().length > 0;
    }
    clearToken(provider) {
        return this.vault.delete(provider.toLowerCase());
    }
    listProviders() {
        return Array.from(this.vault.keys());
    }
}
