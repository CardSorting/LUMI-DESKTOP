/**
 * broccoli-env-probe-substrate.ts
 *
 * In-memory Broccolidb repository for caching toolchain probe descriptors,
 * configuration, metrics, and diagnostic anomalies (Phase 134 / ADR-110 / Target #67).
 */
import type { EnvProbeConfig, EnvProbeMetrics, EnvProbeWorkspaceSnapshot, ToolchainProbeDescriptor } from "../../../core/contracts/env-probe.contracts.js";
export declare class BroccoliEnvProbeSubstrate {
    private config;
    private cachedProbe?;
    private metrics;
    setConfig(config: Partial<EnvProbeConfig>): void;
    getConfig(): EnvProbeConfig;
    setCachedProbe(probe: ToolchainProbeDescriptor): void;
    getCachedProbe(): ToolchainProbeDescriptor | undefined;
    invalidateCache(): void;
    recordPromptHintGenerated(): void;
    getMetrics(): EnvProbeMetrics;
    createSnapshot(snapshotId: string): EnvProbeWorkspaceSnapshot;
    restoreSnapshot(snapshot: EnvProbeWorkspaceSnapshot): void;
    clear(): void;
}
