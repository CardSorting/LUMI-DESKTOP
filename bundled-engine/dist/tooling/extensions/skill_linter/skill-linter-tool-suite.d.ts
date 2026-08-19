/**
 * skill-linter-tool-suite.ts
 *
 * Model tool surface for Deterministic Skill Tree Linter, Frontmatter Conventions
 * & Anti-Scaffolding Guard Subsystem (Phase 135 / ADR-111 / Target #75):
 * 30 specialized model tools for linting skill markdown, inspecting frontmatter rules,
 * DSL queries, swimlanes, dashboards, and HTML/Markdown/CSV exports.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { SkillLinterSupervisor } from "../../../agents/extensions/skill_linter/skill-linter-supervisor.js";
export declare class SkillLinterToolSuite {
    private readonly supervisor;
    private readonly snapshotManager;
    constructor(supervisor: SkillLinterSupervisor);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
