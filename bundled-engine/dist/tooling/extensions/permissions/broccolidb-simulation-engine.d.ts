/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 185: Zero-Dependency Broccoli Simulation Engine
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/src/core/policy/SimulationEngine.ts.
 * Pre-flight architectural impact simulator. Predicts structural integrity outcome, score drop,
 * and downstream impacted dependents during Plan Mode before modifications are applied to disk. Zero external npm dependencies.
 */
import { BroccoliJoyZoningEngine } from "./broccolidb-joy-zoning.js";
export interface SimulationResult {
    safe: boolean;
    predictedScore: number;
    scoreDrop: number;
    violations: string[];
    message: string;
    impactedDependents: string[];
}
export declare class BroccoliSimulationEngine {
    private readonly workspaceRoot;
    private readonly joyEngine;
    constructor(workspaceRoot?: string, joyEngine?: BroccoliJoyZoningEngine);
    /**
     * Simulates a file move/rename and predicts structural impact.
     */
    simulateMove(oldPath: string, newPath: string): SimulationResult;
    /**
     * Simulates writing new content to a file.
     */
    simulateWrite(filePath: string, newContent: string): SimulationResult;
}
