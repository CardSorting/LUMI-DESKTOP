/**
 * Model Tool Suite for Native Nous Portal Provider Operations
 * Subsystem: Target #73 / ADR-116
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import type { NousPortalSupervisor } from "../../../agents/extensions/nous_portal/nous-portal-supervisor.js";
export declare class NousPortalToolSuite {
    private readonly supervisor;
    constructor(supervisor: NousPortalSupervisor);
    getTools(): ToolDefinition[];
}
