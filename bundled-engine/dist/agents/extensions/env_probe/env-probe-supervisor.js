/**
 * env-probe-supervisor.ts
 *
 * Master supervisor coordinating toolchain probing, cached prompt hint retrieval,
 * remote sandbox bypasses, and anomaly indexing (Phase 134 / ADR-110 / Target #67).
 */
const REMOTE_PLATFORMS = new Set([
    "docker",
    "singularity",
    "modal",
    "daytona",
    "ssh",
    "managed_modal",
    "vercel_sandbox",
]);
export class EnvProbeSupervisor {
    substrate;
    engine;
    constructor(substrate, engine) {
        this.substrate = substrate;
        this.engine = engine;
    }
    configure(config) {
        this.substrate.setConfig(config);
    }
    getConfig() {
        return this.substrate.getConfig();
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    getCachedProbe() {
        return this.substrate.getCachedProbe();
    }
    invalidateCache() {
        this.substrate.invalidateCache();
    }
    /**
     * Executes a probe operation and updates the substrate cache.
     */
    executeProbe(params) {
        const duration = params.probeDurationMs ?? 5;
        const descriptor = this.engine.analyzeToolchain({
            ...params,
            probeDurationMs: duration,
        });
        this.substrate.setCachedProbe(descriptor);
        return descriptor;
    }
    /**
     * Generates a single-line system prompt hint.
     * Returns "" (0 tokens) if the environment is clean or on a remote sandbox.
     */
    getSystemPromptHint(platform = "cli") {
        const config = this.substrate.getConfig();
        if (!config.enabled) {
            return "";
        }
        if (config.skipRemoteBackends && REMOTE_PLATFORMS.has(platform.toLowerCase())) {
            return "";
        }
        let probe = this.substrate.getCachedProbe();
        if (!probe) {
            // Default clean probe fallback if not yet executed
            probe = this.executeProbe({
                pythonPath: "/usr/bin/python3",
                pipPath: "/usr/bin/pip",
                pythonVersion: "3.12.0",
                isPep668Managed: false,
                hasActiveVenv: false,
                nodeVersion: "v20.10.0",
                packageManager: "npm",
                probeDurationMs: 1,
            });
        }
        this.substrate.recordPromptHintGenerated();
        return probe.diagnosticHint;
    }
}
