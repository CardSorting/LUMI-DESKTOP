import { FlappyBirdProjectSynthesizer } from "../../../agents/extensions/execution/flappy-bird-project-synthesizer.js";
import type { BenchmarkCaseExecution } from "./benchmark-evaluator.js";
export interface FlappyBirdBenchmarkCheck {
    name: string;
    passed: boolean;
    detail: string;
}
/** Deep, temp-isolated benchmark for a complete generated React/Vite game project. */
export declare class FlappyBirdProjectBenchmark {
    private readonly synthesizer;
    constructor(synthesizer?: FlappyBirdProjectSynthesizer);
    execute(): BenchmarkCaseExecution;
    private check;
    private verifyProjectManifest;
    private verifyPackageContract;
    private verifyConfiguration;
    private verifyCompilation;
    private verifyGameplay;
    private verifyDeterminism;
    private verifyReactApplication;
    private verifyMaterialization;
    private loadGeneratedEngine;
    private reactTypeShim;
    private requiredFile;
    private assert;
}
