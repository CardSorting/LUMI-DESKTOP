import type { IAntiDegenerationGuard, SkillEvolutionSignal } from "../../../core/contracts/skills.contracts.js";
export declare class AntiDegenerationGuard implements IAntiDegenerationGuard {
    /**
     * Validates that proposed evolution content does not introduce degenerations,
     * negative tool refusals, or transient environment errors into the procedural memory.
     */
    validateEvolutionProposal(signal: SkillEvolutionSignal, proposedContent: string): {
        allowed: boolean;
        violations: readonly string[];
    };
}
