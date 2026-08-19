/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 184: Zero-Dependency Broccoli Semantic Axiom Engine
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/src/core/policy/SemanticAxiomEngine.ts.
 * High-level logical truth validator enforcing SIMPLICITY axioms, cognitive bloat limits (2500 lines pre-emptive warning,
 * 3000 lines hard limit), and automatic remediation plan generation for domain/core modules. Zero external npm dependencies.
 */
import { BroccoliJoyZoningEngine } from "./broccolidb-joy-zoning.js";
export interface AxiomViolation {
    axiom: string;
    severity: "ERROR" | "WARN";
    message: string;
    remediation?: string;
}
export declare class BroccoliSemanticAxiomEngine {
    private readonly PREEMPTIVE_THRESHOLD;
    private readonly SIMPLICITY_THRESHOLD;
    private readonly decomposer;
    private readonly joyEngine;
    constructor(joyEngine?: BroccoliJoyZoningEngine);
    /**
     * Validates file content against high-level SIMPLICITY and cognitive bloat axioms.
     */
    validateAxioms(filePath: string, content: string): AxiomViolation[];
}
