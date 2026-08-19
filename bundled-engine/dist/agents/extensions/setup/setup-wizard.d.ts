import * as readline from "node:readline";
import type { EnvironmentKeyResolver } from "../resolution/environment-key-resolver.js";
import type { AuthStorageVault } from "../resolution/auth-storage-vault.js";
import { CodexOAuthManager, type CodexAuthUrlDetails, type OpenAiCodexCredentials } from "../resolution/codex-oauth-manager.js";
import type { CodexProviderBridge } from "../resolution/codex-provider-bridge.js";
import type { LlmProxyGateway } from "../resolution/llm-proxy-gateway.js";
export interface ProviderAuditStatus {
    provider: string;
    configured: boolean;
    source: "environment" | "vault" | "disk-oauth" | "proxy" | "none";
    maskedValue?: string;
}
export interface WhoAmIResult {
    authenticated: boolean;
    activeModel: string;
    codexOAuth?: {
        authenticated: boolean;
        email?: string;
        accountId?: string;
        expiresInMs?: number;
        syncStatus: string;
    };
    configuredProviders: Array<{
        provider: string;
        source: string;
        maskedValue?: string;
    }>;
}
export interface SetupWizardOptions {
    envKeyResolver: EnvironmentKeyResolver;
    authStorageVault: AuthStorageVault;
    codexOAuthManager: CodexOAuthManager;
    codexProviderBridge: CodexProviderBridge;
    proxyGateway: LlmProxyGateway;
    browserLauncher?: (targetUrl: string) => Promise<void>;
}
export type ApiKeyProviderId = "anthropic" | "openai" | "google" | "deepseek";
export interface CodexOAuthFlow {
    auth: CodexAuthUrlDetails;
    callback: Promise<string | null>;
    close: () => void;
}
/**
 * SetupWizard.
 * Interactive configuration wizard for LLM Provider API Keys & OpenAI Codex OAuth PKCE flow.
 * Manages key entry, local OAuth callback HTTP server execution, isolated disk persistence (~/.lumi/config.json),
 * and connection diagnostic testing.
 */
export declare class SetupWizard {
    private readonly envKeyResolver;
    private readonly authStorageVault;
    private readonly codexOAuthManager;
    private readonly codexProviderBridge;
    private readonly proxyGateway;
    private readonly browserLauncher;
    private savedModelName?;
    constructor(options: SetupWizardOptions);
    auditStatus(): ProviderAuditStatus[];
    getWhoAmI(activeModel?: string): WhoAmIResult;
    displayWhoAmI(activeModel?: string): void;
    logoutCodexOAuth(): boolean;
    clearAllCredentials(): void;
    displayAuditTable(): void;
    displayDoctor(): void;
    runInteractiveWizard(providedReadLine?: readline.Interface): Promise<void>;
    configureApiKeys(rl: readline.Interface): Promise<void>;
    configureProviderApiKey(provider: ApiKeyProviderId, apiKey: string): void;
    setSavedModel(modelName: string): void;
    getSavedModel(): string | undefined;
    useDefaultProxyGateway(): void;
    beginCodexOAuthFlow(): CodexOAuthFlow;
    openCodexOAuthLogin(targetUrl: string): Promise<void>;
    completeCodexOAuthFlow(authorizationResponse: string, codeVerifier: string): Promise<OpenAiCodexCredentials>;
    configureCodexOAuth(rl: readline.Interface): Promise<void>;
    configureProxyGateway(rl: readline.Interface): Promise<void>;
    testConnections(): Promise<void>;
    private saveConfigToDisk;
    private loadSavedConfig;
    private loadDotEnvFile;
    testProviderConnection(providerName: string): Promise<{
        passed: boolean;
        details: string;
    }>;
    private saveCodexCredentialsToDisk;
    private extractAuthorizationCode;
    private askQuestion;
}
