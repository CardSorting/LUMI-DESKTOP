import type { GrandBenchmarkResult } from "./master-benchmark-orchestrator.js";
import type { RuntimeSmokeReport } from "./runtime-smoke-suite.js";
import type { GuardrailAuditReport } from "../policy/architecture-guardrail-gate.js";
export interface LiveBaselineInput {
    repositoryVersion: string;
    configuredModel: string;
    smoke: RuntimeSmokeReport;
    benchmark: GrandBenchmarkResult;
    guardrails: GuardrailAuditReport;
}
export interface LiveBaselineWriteResult {
    generatedAt: string;
    passed: boolean;
    files: string[];
}
/** Atomically generates human- and machine-readable baselines from one live run. */
export declare class LiveBaselineReporter {
    write(outputRoot: string, input: LiveBaselineInput): LiveBaselineWriteResult;
    private toSerializableBaseline;
    private renderBenchmarkReport;
    private renderArchitecturalAudit;
    private escapeCell;
    private writeAtomic;
}
