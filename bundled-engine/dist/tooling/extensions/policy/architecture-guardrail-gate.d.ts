import type { LumiMonolith } from "../../../index.js";
export interface GuardrailCheckResult {
    passed: boolean;
    ruleName: string;
    measuredValue: string | number;
    threshold: string | number;
    details: string;
}
export interface GuardrailAuditReport {
    overallPassed: boolean;
    totalChecks: number;
    passedCount: number;
    failedCount: number;
    results: GuardrailCheckResult[];
}
/**
 * ArchitectureGuardrailGate.
 * Enforcement engine for repository protection, performance SLA limits, zero-GC slab memory invariants,
 * zero-barrel import rules, and base class immutability.
 */
export declare class ArchitectureGuardrailGate {
    private readonly maxTurnLatencyMs;
    private readonly minThroughputTps;
    private readonly maxRewindLatencyMs;
    private readonly expectedSlabCapacityBytes;
    runFullGuardrailAudit(monolith: LumiMonolith): Promise<GuardrailAuditReport>;
    private scanForbiddenBarrelImports;
}
