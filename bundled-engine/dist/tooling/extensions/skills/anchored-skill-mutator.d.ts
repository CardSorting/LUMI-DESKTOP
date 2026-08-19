import type { AnchoredHands } from "../hashline/hands.js";
import type { Eyes } from "../../base/eyes.js";
import type { IAnchoredSkillMutator, SkillMutationPayload, SkillMutationResult, SkillTreeDag } from "../../../core/contracts/skills.contracts.js";
export declare class AnchoredSkillMutator implements IAnchoredSkillMutator {
    private readonly hands;
    private readonly eyes;
    private readonly readSkillIds;
    constructor(hands: AnchoredHands, eyes: Eyes);
    markSkillRead(skillId: string): void;
    verifyProvenanceRead(skillId: string): boolean;
    private computeHash;
    applyMutation(payload: SkillMutationPayload, currentDag: SkillTreeDag): Promise<SkillMutationResult>;
}
