/**
 * deterministic-skill-linter-engine.ts
 *
 * Pure TypeScript deterministic engine for skill tree linting, frontmatter convention checks,
 * shell-to-native tool mappings, and anti-scaffolding guards (Phase 135 / ADR-111 / Target #68).
 */
import type { SkillLinterConfig, SkillLintFinding, SkillLintReport } from "../../../core/contracts/skill-linter.contracts.js";
export interface ParsedSkillEnvelope {
    name?: string;
    description?: string;
    platforms?: string[];
    body: string;
    filesInDir?: string[];
    scriptContents?: Record<string, string>;
}
export declare class DeterministicSkillLinterEngine {
    /**
     * Parses standard YAML frontmatter block from SKILL.md content.
     */
    parseSkillContent(rawContent: string): ParsedSkillEnvelope;
    /**
     * Deeply lints a skill envelope against all active authoring rules.
     */
    lintSkill(skillName: string, envelope: ParsedSkillEnvelope, config: SkillLinterConfig, dirName?: string): SkillLintReport;
    formatLintFinding(finding: SkillLintFinding): string;
    formatLintReport(report: SkillLintReport): string;
}
