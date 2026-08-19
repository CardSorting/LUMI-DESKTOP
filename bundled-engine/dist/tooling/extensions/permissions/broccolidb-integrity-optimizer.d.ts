/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 181: Zero-Dependency Broccoli Integrity Optimizer
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/src/core/policy/IntegrityOptimizer.ts.
 * Scans workspace architecture profiles to identify layer drift optimization opportunities,
 * deadwood export sensing with archetypal file protection, and structural integrity gain scoring. Zero external npm dependencies.
 */
import { BroccoliJoyZoningEngine } from "./broccolidb-joy-zoning.js";
export interface OptimizationOpportunity {
    file: string;
    currentLayer: string;
    recommendedLayer: string;
    reason: string;
    integrityGain: number;
    type: "STRUCTURAL" | "DEADWOOD" | "COHESION" | "CYCLE_BREAK";
    action: "MOVE" | "EXTRACT" | "DECOUPLE" | "HARDEN";
}
export declare class BroccoliIntegrityOptimizer {
    private readonly joyEngine;
    constructor(joyEngine?: BroccoliJoyZoningEngine);
    /**
     * Scans a list of file paths for structural layer drift optimization opportunities.
     */
    findOptimizations(filePaths: string[]): OptimizationOpportunity[];
}
