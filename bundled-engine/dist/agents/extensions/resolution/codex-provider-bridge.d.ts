import type { CodexOAuthManager } from "./codex-oauth-manager.js";
import type { AuthStorageVault } from "./auth-storage-vault.js";
import type { EnvironmentKeyResolver } from "./environment-key-resolver.js";
export interface ResolvedAuthHeaders {
    headers: Record<string, string>;
    authType: "codex-oauth" | "api-key" | "none";
}
export declare const MODERN_GPT56_MODELS: readonly ["gpt-5.6-terra", "gpt-5.6-luna", "gpt-5.6-sol", "gpt-5.6-codex"];
export type ModernGpt56Model = typeof MODERN_GPT56_MODELS[number];
/**
 * Pass 104: Codex Provider Bridge
 * Integrates OpenAI Codex OAuth alongside standard API Key providers in LUMI-JOY model resolution.
 * Detects Codex & modern GPT 5.6 (Terra/Luna/Sol) model requests and injects Bearer OAuth access tokens and ChatGPT-Account-Id headers.
 */
export declare class CodexProviderBridge {
    private readonly codexOAuthManager;
    private readonly authVault?;
    private readonly envKeyResolver?;
    constructor(codexOAuthManager: CodexOAuthManager, authVault?: AuthStorageVault, envKeyResolver?: EnvironmentKeyResolver);
    isCodexProvider(modelName: string): boolean;
    createCodexFetchHeaders(accessToken: string, accountId?: string): Record<string, string>;
    resolveProviderName(modelName: string): string;
    getDefaultEndpointForModel(modelName: string): string;
    resolveProviderAuth(modelName: string, fallbackApiKey?: string): Promise<ResolvedAuthHeaders>;
    getModernModels(): readonly string[];
    getOAuthManager(): CodexOAuthManager;
}
