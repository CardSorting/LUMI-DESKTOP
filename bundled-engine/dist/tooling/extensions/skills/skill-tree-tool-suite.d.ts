import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import type { IAnchoredSkillMutator, IBroccoliSkillTreeSubstrate, ISkillTreeParser } from "../../../core/contracts/skills.contracts.js";
import type { Eyes } from "../../base/eyes.js";
/**
 * SkillTreeToolSuite.
 * Absorbed under ADR-014 (AKD-DSO Osmosis Paradigm).
 *
 * Model tool suite exposing skill DAG inspection, progressive on-demand loading,
 * anchored mutations, mastery scoring, and deterministic curation.
 */
export declare class SkillTreeToolSuite {
    private readonly substrate;
    private readonly mutator?;
    private readonly parser?;
    private readonly eyes?;
    private readonly snapshotManager;
    private readonly curator;
    constructor(substrate: IBroccoliSkillTreeSubstrate, mutator?: IAnchoredSkillMutator, parser?: ISkillTreeParser, eyes?: Eyes);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>, _cwd?: string): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
