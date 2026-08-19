/**
 * [LAYER: AGENTS EXTENSION]
 * Pass 116: Multi-Agent Convergence Engine Substrate
 *
 * Implements multi-role priority lattice consensus (PRIORITY_LATTICE), BFT phase filtering,
 * conflict detection, and decision resolution for multi-agent swarm task outputs.
 */
export declare const PRIORITY_LATTICE: Record<string, number>;
export interface AgentRefinement {
    id: string;
    role: string;
    targetFile?: string;
    recommendation: string;
    rationale: string;
    confidence: number;
}
export interface ResolvedDecision {
    id: string;
    role: string;
    recommendation: string;
    rationale: string;
    priorityScore: number;
}
export interface ConflictResolution {
    refinementIds: string[];
    winningRole: string;
    resolution: string;
    rationale: string;
}
export declare class ConvergenceEngineSubstrate {
    /**
     * Evaluates role priority according to the PRIORITY_LATTICE map.
     */
    static getRolePriority(role: string): number;
    /**
     * Filters out low-confidence refinements (BFT Phase 1 filtering).
     */
    applyBFTFiltering(refinements: AgentRefinement[], minConfidence?: number): AgentRefinement[];
    /**
     * Resolves conflicts between overlapping agent refinements based on priority lattice scores.
     */
    converge(refinements: AgentRefinement[]): {
        decisions: ResolvedDecision[];
        resolvedConflicts: ConflictResolution[];
    };
}
