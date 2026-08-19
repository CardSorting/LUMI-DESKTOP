/**
 * web-intelligence-tool-suite.ts
 *
 * Model tool surface for the Web Intelligence Subsystem (Phase 82 / ADR-034).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { WebIntelligenceSupervisor } from "../../../agents/extensions/web/web-intelligence-supervisor.js";
export declare class WebIntelligenceToolSuite {
    private readonly supervisor;
    constructor(supervisor: WebIntelligenceSupervisor);
    getTools(): ToolDefinition[];
}
