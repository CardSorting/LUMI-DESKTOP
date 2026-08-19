import { MonolithBenchmarkEvaluator, type BenchmarkSuiteResult, type BenchmarkTestCase } from "./benchmark-evaluator.js";
import type { LumiMonolith } from "../../../index.js";
export interface GrandBenchmarkResult {
    suiteResult: BenchmarkSuiteResult;
    timestamp: number;
    passed: boolean;
    totalDurationMs: number;
    throughputTps: number;
    throughputPerMinute: number;
}
/**
 * MasterBenchmarkOrchestrator.
 * Absorbed in Pass 73 (ADR-038 / ADR-012).
 *
 * Runs comprehensive multi-phase benchmark suites across engine execution, memory, VFS, and tooling.
 */
export declare class MasterBenchmarkOrchestrator {
    private readonly benchmarkEvaluator;
    constructor(benchmarkEvaluator?: MonolithBenchmarkEvaluator);
    runGrandBenchmarkSuite(monolith: LumiMonolith, customCases?: BenchmarkTestCase[]): Promise<GrandBenchmarkResult>;
}
