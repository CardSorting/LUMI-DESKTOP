/**
 * deterministic-env-probe-engine.ts
 *
 * Pure TypeScript deterministic engine for toolchain diagnostic sensing,
 * PEP-668 inspection, and single-line prompt hint generation (Phase 134 / ADR-110 / Target #67).
 */
import type { ToolchainAnomalyCategory, ToolchainProbeDescriptor } from "../../../core/contracts/env-probe.contracts.js";
export declare class DeterministicEnvProbeEngine {
    /**
     * Analyzes probe raw inputs and classifies toolchain anomalies.
     */
    analyzeToolchain(params: {
        pythonPath?: string;
        pipPath?: string;
        pythonVersion?: string;
        isPep668Managed?: boolean;
        hasActiveVenv?: boolean;
        venvPath?: string;
        nodeVersion?: string;
        packageManager?: string;
        probeDurationMs: number;
    }): ToolchainProbeDescriptor;
    /**
     * Generates at most ONE concise single-line hint string for the system prompt.
     * If no anomalies exist, returns "" (0 token overhead).
     */
    formatDiagnosticHint(anomalies: ToolchainAnomalyCategory[], info: {
        pythonPath?: string;
        pipPath?: string;
        isPep668Managed?: boolean;
        packageManager?: string;
    }): string;
}
