import type { AuthStorageVault } from "./auth-storage-vault.js";
export interface OpenAiCodexCredentials {
    type: "openai-codex";
    access_token: string;
    refresh_token: string;
    expires: number;
    email?: string;
    accountId?: string;
    id_token?: string;
}
export interface CodexAuthUrlDetails {
    url: string;
    codeVerifier: string;
    state: string;
}
export interface AuthSourceAudit {
    path: string;
    exists: boolean;
    mode?: number;
    isReadable: boolean;
    lastModified?: number;
    hasTokens: boolean;
    accountId?: string;
    expiresAt?: number;
}
export interface CodexAuthDiagnostics {
    authenticated: boolean;
    accountId?: string;
    email?: string;
    expiresAt?: number;
    expiresInMs?: number;
    isExpired: boolean;
    hasValidRefreshToken: boolean;
    sources: AuthSourceAudit[];
    syncStatus: "SYNCHRONIZED" | "DESYNCHRONIZED" | "UNCONFIGURED";
}
export declare const OPENAI_CODEX_OAUTH_CONFIG: {
    readonly authorizationEndpoint: "https://auth.openai.com/oauth/authorize";
    readonly tokenEndpoint: "https://auth.openai.com/oauth/token";
    readonly clientId: "app_EMoamEEZ73f0CkXaXp7hrann";
    readonly redirectUri: "http://localhost:1455/auth/callback";
    readonly scopes: "openid profile email offline_access";
    readonly callbackPort: 1455;
    readonly callbackHost: "127.0.0.1";
};
/**
 * Writes data atomically to disk with explicit 0o600 file permissions and fsync flushing.
 * Avoids partial writes, race condition corruption, or permission leakage.
 */
export declare function writeAtomicJsonFile(targetPath: string, data: unknown): void;
/**
 * Pass 103: OpenAI Codex OAuth Manager (Enterprise Resilience Edition)
 * Ingests OpenAI Codex OAuth PKCE flow & credentials lifecycle.
 * Features:
 * - Single-Flight Refresh Mutex: Eliminates race conditions during token rotation.
 * - Atomic Multi-Source Persistence: Deterministically writes to ~/.codex/auth.json and ~/.lumi/config.json with 0o600 mode.
 * - Multi-Source Freshness Reconciliation: Evaluates last_refresh, file mtimeMs, and JWT claims to avoid stale tokens.
 * - Deep Diagnostics: Provides comprehensive telemetry on token leases and synchronization posture.
 */
export declare class CodexOAuthManager {
    private credentials;
    private readonly authVault?;
    private refreshPromise;
    constructor(authVault?: AuthStorageVault);
    generateAuthUrl(): CodexAuthUrlDetails;
    exchangeCodeForTokens(code: string, codeVerifier: string): Promise<OpenAiCodexCredentials>;
    /**
     * Refreshes the active access token using Single-Flight in-flight deduplication.
     * Concurrently invoked calls coalesce on the single active network request to prevent RTR token invalidation collisions.
     */
    refreshAccessToken(): Promise<OpenAiCodexCredentials>;
    isTokenExpired(bufferMs?: number): boolean;
    getValidAccessToken(): Promise<string | null>;
    getCredentials(): Readonly<OpenAiCodexCredentials> | null;
    saveCredentials(credentials: OpenAiCodexCredentials, syncToDisk?: boolean): void;
    syncCredentialsToDisk(credentials: OpenAiCodexCredentials): void;
    /**
     * Evaluates all candidate credential paths, choosing the freshest valid credentials
     * and synchronizing all stores to prevent cross-process drift.
     */
    loadFromDisk(authPath?: string, candidatePathsOverride?: string[]): boolean;
    getAuthDiagnostics(): CodexAuthDiagnostics;
    getChatGPTAccountId(): string | undefined;
    clearCredentials(): void;
}
