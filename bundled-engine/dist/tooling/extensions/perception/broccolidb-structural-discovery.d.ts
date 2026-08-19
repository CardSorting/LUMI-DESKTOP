/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 158: Zero-Dependency Broccoli Structural Discovery Service
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/agent-context/StructuralDiscoveryService.ts).
 * Analyzes workspace file dependency graphs, calculates node blast radius, centrality scores, and critical dependent sets
 * with incremental inverse graph indexing. Zero external npm dependencies.
 */
export interface StructuralBlastRadius {
    targetPath: string;
    affectedNodes: string[];
    centralityScore: number;
    criticalDependents: string[];
}
export declare class BroccoliStructuralDiscoveryService {
    private readonly workspaceRoot;
    private readonly forwardGraph;
    private readonly inverseGraph;
    constructor(workspaceRoot?: string);
    /**
     * Registers a dependency edge from source module to imported target.
     */
    addDependency(sourcePath: string, importedPath: string): void;
    /**
     * Calculates the structural blast radius for a given target file.
     */
    getBlastRadius(filePath: string): StructuralBlastRadius;
    /**
     * Clears in-memory dependency graphs.
     */
    clear(): void;
}
