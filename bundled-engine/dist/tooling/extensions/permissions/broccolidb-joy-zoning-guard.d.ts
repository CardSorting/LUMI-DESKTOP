/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 164: Zero-Dependency Broccoli Joy-Zoning Guard
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/src/utils/joy-zoning.ts.
 * Enforces single-direction architectural layer boundary rules, preventing illegal imports (e.g. Domain importing Infrastructure or Core importing UI)
 * to guarantee strict clean-architecture layer isolation. Zero external npm dependencies.
 */
import { BroccoliJoyZoningEngine, type JoyLayer } from "./broccolidb-joy-zoning.js";
export interface BoundaryViolation {
    sourceFile: string;
    sourceLayer: JoyLayer;
    importedFile: string;
    targetLayer: JoyLayer;
    reason: string;
}
export interface BoundaryValidationResult {
    valid: boolean;
    violations: BoundaryViolation[];
}
export declare class BroccoliJoyZoningGuard {
    private readonly engine;
    private readonly LAYER_TIER;
    constructor(engine?: BroccoliJoyZoningEngine);
    /**
     * Validates dependency imports between source file and target imported file.
     */
    validateLayerBoundary(sourceFile: string, importedFile: string, sourceContent?: string): BoundaryValidationResult;
}
