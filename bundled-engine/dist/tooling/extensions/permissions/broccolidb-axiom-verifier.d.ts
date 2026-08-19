/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 160: Zero-Dependency Broccoli Axiom Verifier
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/src/core/policy/AxiomVerificationService.ts.
 * Validates file layer headers ([LAYER: DOMAIN/CORE/INFRASTRUCTURE]), provides proactive architectural layer context,
 * and generates actionable correction hints for layer boundary leaks. Zero external npm dependencies.
 */
import { BroccoliJoyZoningEngine } from "./broccolidb-joy-zoning.js";
import { BroccoliJoyZoningGuard } from "./broccolidb-joy-zoning-guard.js";
import { BroccoliWorkspaceArchitectureProfiler } from "./broccolidb-architecture-profiler.js";
import { BroccoliTspPolicyPlugin } from "./broccolidb-tsp-policy.js";
import { BroccoliReactivePolicyObserver } from "./broccolidb-reactive-policy.js";
import { BroccoliUniversalGuard } from "./broccolidb-universal-guard.js";
import { BroccoliSemanticAxiomEngine } from "./broccolidb-semantic-axiom.js";
export interface AxiomVerificationResult {
    valid: boolean;
    errors: string[];
    correctionHint?: string;
}
export declare class BroccoliAxiomVerifier {
    readonly joyZoningEngine: BroccoliJoyZoningEngine;
    readonly joyZoningGuard: BroccoliJoyZoningGuard;
    readonly profiler: BroccoliWorkspaceArchitectureProfiler;
    readonly tspPolicy: BroccoliTspPolicyPlugin;
    readonly reactiveObserver: BroccoliReactivePolicyObserver;
    readonly universalGuard: BroccoliUniversalGuard;
    readonly semanticAxiom: BroccoliSemanticAxiomEngine;
    /**
     * Returns proactive architectural guidance for a given file's layer tag.
     */
    getFileLayerContext(filePath: string, layer: string): string;
    /**
     * Generates a concise correction hint for architectural layer tag violations.
     */
    getCorrectionHint(errors: string[], filePath?: string, layer?: string): string;
    /**
     * Audits file content for architectural layer tag compliance.
     */
    verifyLayerTag(filePath: string, fileContent: string): AxiomVerificationResult;
}
