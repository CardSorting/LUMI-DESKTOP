/**
 * env-probe-supervisor.ts
 *
 * Master supervisor coordinating toolchain probing, cached prompt hint retrieval,
 * remote sandbox bypasses, and anomaly indexing (Phase 134 / ADR-110 / Target #67).
 */
import type { BroccoliEnvProbeSubstrate } from "../../../sessions/extensions/env_probe/broccoli-env-probe-substrate.js";
import type { DeterministicEnvProbeEngine } from "./deterministic-env-probe-engine.js";
import type { EnvProbeConfig, EnvProbeMetrics, ToolchainProbeDescriptor } from "../../../core/contracts/env-probe.contracts.js";
export declare class EnvProbeSupervisor {
    private readonly substrate;
    private readonly engine;
    constructor(substrate: BroccoliEnvProbeSubstrate, engine: DeterministicEnvProbeEngine);
    configure(config: Partial<EnvProbeConfig>): void;
    getConfig(): EnvProbeConfig;
    getMetrics(): EnvProbeMetrics;
    getCachedProbe(): ToolchainProbeDescriptor | undefined;
    invalidateCache(): void;
    /**
     * Executes a probe operation and updates the substrate cache.
     */
    executeProbe(params: {
        pythonPath?: string;
        pipPath?: string;
        pythonVersion?: string;
        isPep668Managed?: boolean;
        hasActiveVenv?: boolean;
        venvPath?: string;
        nodeVersion?: string;
        packageManager?: string;
        probeDurationMs?: number;
    }): ToolchainProbeDescriptor;
    /**
     * Generates a single-line system prompt hint.
     * Returns "" (0 tokens) if the environment is clean or on a remote sandbox.
     */
    getSystemPromptHint(platform?: string): string;
}
