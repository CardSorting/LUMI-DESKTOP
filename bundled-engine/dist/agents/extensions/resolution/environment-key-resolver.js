/**
 * EnvironmentKeyResolver.
 * Absorbed from packages/ai/src/env-api-keys.ts (Pass 25 / ADR-012).
 *
 * Inspects system environment variables for AI provider API keys.
 */
export class EnvironmentKeyResolver {
    providerEnvMap = {
        anthropic: "ANTHROPIC_API_KEY",
        openai: "OPENAI_API_KEY",
        google: "GEMINI_API_KEY",
        deepseek: "DEEPSEEK_API_KEY",
    };
    resolveKey(provider) {
        const p = provider.toLowerCase();
        const envVar = this.providerEnvMap[p];
        if (envVar && process.env[envVar]) {
            return process.env[envVar];
        }
        if (p === "openai" || p === "codex" || p.includes("gpt")) {
            return process.env.OPENAI_API_KEY || null;
        }
        if (p === "google" || p === "gemini") {
            return process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || null;
        }
        return null;
    }
    getProviderStatuses() {
        return Object.entries(this.providerEnvMap).map(([provider, envVar]) => {
            const key = process.env[envVar];
            const hasKey = typeof key === "string" && key.length > 0;
            const maskedKey = hasKey ? `${key.substring(0, 4)}...${key.slice(-4)}` : undefined;
            return {
                provider,
                envVar,
                hasKey,
                maskedKey,
            };
        });
    }
}
