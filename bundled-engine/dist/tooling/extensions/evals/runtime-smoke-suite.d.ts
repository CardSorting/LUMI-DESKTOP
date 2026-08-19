import type { LumiMonolith } from "../../../index.js";
import { CURRENT_EVOLUTION_BASELINE, type CompositionVerification } from "../../../factories/grand-monolith-synthesizer.js";
export interface RuntimeSmokeCheckResult {
    id: string;
    category: string;
    name: string;
    passed: boolean;
    durationMs: number;
    detail: string;
}
export interface RuntimeSmokeReport {
    baseline: typeof CURRENT_EVOLUTION_BASELINE;
    passed: boolean;
    totalChecks: number;
    passedCount: number;
    failedCount: number;
    durationMs: number;
    composition: CompositionVerification;
    checks: RuntimeSmokeCheckResult[];
}
/** Capability-based smoke verification for the current runtime baseline. */
export declare class RuntimeSmokeSuite {
    run(monolith: LumiMonolith): Promise<RuntimeSmokeReport>;
    private executeCheck;
    private assert;
}
