import type { LumiMonolith } from "../../../index.js";
import type { EngineTickOutcome } from "../../../core/contracts/agent.contracts.js";
export interface BenchmarkTestCase {
    name: string;
    prompt?: string;
    expectedKeywords?: string[];
    execute?: (monolith: LumiMonolith) => Promise<BenchmarkCaseExecution> | BenchmarkCaseExecution;
}
export interface BenchmarkCaseExecution {
    outcome: EngineTickOutcome;
    response: string;
    assertionPassed?: boolean;
    assertions?: BenchmarkAssertionResult[];
}
export interface BenchmarkAssertionResult {
    name: string;
    passed: boolean;
    detail: string;
}
export interface BenchmarkTestResult {
    testName: string;
    durationMs: number;
    passed: boolean;
    outcome: EngineTickOutcome;
    actualResponse: string;
    assertions: BenchmarkAssertionResult[];
}
export interface BenchmarkSuiteResult {
    totalTests: number;
    passCount: number;
    failCount: number;
    totalDurationMs: number;
    meanLatencyMs: number;
    passRate: number;
    results: BenchmarkTestResult[];
}
/**
 * MonolithBenchmarkEvaluator.
 * Absorbed from packages/evals (Pass 18 / ADR-012).
 *
 * Runs automated evaluation suites, measures turn tick latency, and validates frame assertions.
 */
export declare class MonolithBenchmarkEvaluator {
    private readonly defaultCases;
    runBenchmarkSuite(monolith: LumiMonolith, customCases?: BenchmarkTestCase[]): Promise<BenchmarkSuiteResult>;
}
