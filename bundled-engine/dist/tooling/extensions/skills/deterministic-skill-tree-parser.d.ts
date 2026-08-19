import type { ISkillTreeParser, SkillNodeManifest, SkillTreeDag } from "../../../core/contracts/skills.contracts.js";
export declare class DeterministicSkillTreeParser implements ISkillTreeParser {
    /**
     * Sanitizes source text against invisible and bidirectional Unicode control characters
     * (Trojan Source vulnerability prevention).
     */
    sanitizeSourceText(text: string): string;
    /**
     * Calculates deterministic SHA-256 hash for content.
     */
    private computeHash;
    /**
     * Parses raw markdown and YAML frontmatter into a typed SkillNodeManifest.
     */
    parseSkillMarkdown(folderName: string, filePath: string, rawContent: string): SkillNodeManifest;
    /**
     * Validates frontmatter adhering to strict standards:
     * - Name: lowercase-hyphenated, <= 64 chars.
     * - Description: <= 60 chars, single sentence ending with a period.
     * - Author: required.
     */
    validateFrontmatter(manifest: SkillNodeManifest): {
        valid: boolean;
        errors: readonly string[];
    };
    /**
     * Constructs the topological Skill Tree DAG and evaluates unlock states.
     */
    buildSkillDag(manifests: readonly SkillNodeManifest[]): SkillTreeDag;
}
