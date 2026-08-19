export interface ProviderKeyStatus {
    provider: string;
    envVar: string;
    hasKey: boolean;
    maskedKey?: string;
}
/**
 * EnvironmentKeyResolver.
 * Absorbed from packages/ai/src/env-api-keys.ts (Pass 25 / ADR-012).
 *
 * Inspects system environment variables for AI provider API keys.
 */
export declare class EnvironmentKeyResolver {
    private readonly providerEnvMap;
    resolveKey(provider: string): string | null;
    getProviderStatuses(): ProviderKeyStatus[];
}
