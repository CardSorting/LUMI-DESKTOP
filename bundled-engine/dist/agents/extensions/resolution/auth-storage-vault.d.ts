export interface AuthTokenRecord {
    provider: string;
    token: string;
    updatedAt: number;
}
/**
 * Pass 97: Auth Storage Vault
 * Ingests runtime authentication credential storage & OAuth token vault concepts from `packages/coding-agent/src/core/auth-storage.ts`.
 * Manages in-memory provider tokens, API keys, and authorization credentials safely.
 */
export declare class AuthStorageVault {
    private vault;
    constructor();
    setToken(provider: string, token: string): AuthTokenRecord;
    getToken(provider: string): string | undefined;
    hasToken(provider: string): boolean;
    clearToken(provider: string): boolean;
    listProviders(): readonly string[];
}
