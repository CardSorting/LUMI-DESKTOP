/**
 * skills-sync-tool-suite.ts
 *
 * Model tool definitions exposing Distributed Skill Sync Protocol, CAS Ref Head,
 * 3-Way Merge Resolution & Provenance Ledger to agents and CLI (Phase 112 / ADR-088 / Target #45).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import type { SkillsSyncSupervisor } from "../../../agents/extensions/skills_sync/skills-sync-supervisor.js";
export declare class SkillsSyncToolSuite {
    private readonly supervisor;
    constructor(supervisor: SkillsSyncSupervisor);
    getTools(): ToolDefinition[];
}
