/**
 * Model Tool Suite for Goal Management, Quality Gates, Milestone DAGs, Diffing & Retrospectives
 * Subsystem: Target #74 / ADR-117
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import type { GoalSupervisor } from "../../../agents/extensions/goals/goal-supervisor.js";
export declare class GoalToolSuite {
    private readonly supervisor;
    constructor(supervisor: GoalSupervisor);
    getTools(): ToolDefinition[];
}
