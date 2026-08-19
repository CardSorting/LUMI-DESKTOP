/**
 * skills-hub-tool-suite.ts
 *
 * Model tool surface for Skills Hub & Package Quarantine Subsystem (Phase 89 / ADR-041).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { SkillsHubSupervisor } from "../../../agents/extensions/skills-hub/skills-hub-supervisor.js";
export declare class SkillsHubToolSuite {
    private readonly supervisor;
    constructor(supervisor: SkillsHubSupervisor);
    getTools(): ToolDefinition[];
}
