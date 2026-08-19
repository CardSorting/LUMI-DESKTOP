/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 167: Zero-Dependency Broccoli Joy-Zoning Module Decomposer
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/src/core/policy/ModuleDecomposer.ts.
 * Analyzes complex monolithic modules and provides step-by-step Joy-Zoning refactoring recommendations
 * (EXTRACT, MOVE, DECOUPLE, HARDEN), calculating structural integrity scores (0-100) and logic island boundaries. Zero external npm dependencies.
 */
import { BroccoliJoyZoningEngine, type JoyLayer } from "./broccolidb-joy-zoning.js";
export type DecompositionAction = "EXTRACT" | "MOVE" | "DECOUPLE" | "HARDEN";
export interface DecompositionStep {
    action: DecompositionAction;
    target: string;
    destination: string;
    reason: string;
    risk: "LOW" | "MEDIUM" | "HIGH";
}
export interface DecompositionPlan {
    filePath: string;
    currentLayer: JoyLayer;
    integrityScore: number;
    projectedIntegrityScore: number;
    steps: DecompositionStep[];
}
export declare class BroccoliJoyZoningModuleDecomposer {
    private readonly joyEngine;
    constructor(joyEngine?: BroccoliJoyZoningEngine);
    /**
     * Analyzes a file's content and returns a structured Joy-Zoning decomposition plan.
     */
    analyzeDecomposition(filePath: string, content: string): DecompositionPlan;
}
