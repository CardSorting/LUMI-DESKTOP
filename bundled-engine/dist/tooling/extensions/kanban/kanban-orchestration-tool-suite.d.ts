/**
 * kanban-orchestration-tool-suite.ts
 *
 * Model tool surface for the World-Class Kanban Subsystem (ADR-118).
 * Provides ergonomic model tools for task tracking, typed blocking, dependency linking,
 * comments, natural query search, desktop notifications, deadline audits, and HTML export.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { KanbanBoardSupervisor } from "../../../agents/extensions/kanban/kanban-board-supervisor.js";
export declare class KanbanOrchestrationToolSuite {
    private readonly supervisor;
    constructor(supervisor: KanbanBoardSupervisor);
    getTools(): ToolDefinition[];
}
