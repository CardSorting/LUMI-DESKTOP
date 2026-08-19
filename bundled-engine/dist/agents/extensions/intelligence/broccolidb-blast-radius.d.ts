/**
 * [LAYER: AGENTS EXTENSION]
 * Pass 131: Zero-Dependency Broccoli Blast Radius Calculator
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/agent-context/StructuralDiscoveryService.ts).
 * Calculates file edit blast radius, inverse dependency graph traversal, centrality scores,
 * and critical dependent lists without external parsing libraries. Zero external npm dependencies.
 */
import { BroccoliStructuralDiscoveryService } from "../../../tooling/extensions/perception/broccolidb-structural-discovery.js";
export interface BlastRadiusResult {
    targetFile: string;
    affectedNodes: string[];
    centralityScore: number;
    criticalDependents: string[];
    dependencyDepth: number;
}
export interface FileDependencyNode {
    filePath: string;
    imports: string[];
}
export declare class BroccoliBlastRadiusCalculator {
    private readonly workspaceRoot;
    readonly structuralDiscovery: BroccoliStructuralDiscoveryService;
    constructor(workspaceRoot?: string);
    /**
     * Normalizes relative file paths against workspace root.
     */
    private normalize;
    /**
     * Calculates inverse dependency blast radius for a target file across a file dependency graph.
     */
    calculateBlastRadius(targetFilePath: string, graphNodes: FileDependencyNode[]): BlastRadiusResult;
}
