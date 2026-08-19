import type { SkillTreeDag } from "../../../core/contracts/skills.contracts.js";
export declare class SkillTreePromptComposer {
    /**
     * Composes a compact, cache-friendly Tier 1 Skill Tree summary for system prompt injection.
     * Only includes unlocked skills, keeping descriptions strictly bounded to preserve token cache.
     */
    composeSkillTreePromptContext(dag: SkillTreeDag): string;
}
