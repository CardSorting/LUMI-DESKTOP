import type { IDeterministicSkillCurator, IBroccoliSkillTreeSubstrate } from "../../../core/contracts/skills.contracts.js";
export declare class DeterministicSkillCurator implements IDeterministicSkillCurator {
    private readonly substrate;
    constructor(substrate: IBroccoliSkillTreeSubstrate);
    /**
     * Evaluates decay based on elapsed game engine ticks rather than wall-clock time.
     */
    evaluateDecay(currentTick: number, staleTickThreshold?: number, archiveTickThreshold?: number): {
        staleNodeIds: readonly string[];
        archivableNodeIds: readonly string[];
    };
    /**
     * Detects clusters of overlapping skills using Jaccard similarity across tags, related skills, and tokens.
     */
    detectConsolidationClusters(similarityThreshold?: number): readonly {
        clusterName: string;
        nodeIds: readonly string[];
        similarityScore: number;
    }[];
}
