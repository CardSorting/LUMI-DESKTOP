/**
 * reasoning-tool-suite.ts
 *
 * Model tool suite exposing dynamic streaming reasoning scrubbing, user-customizable tag pairs,
 * dynamic model timeout floors, and adaptive thinking budget configuration (Phase 102 / ADR-056).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { ReasoningSupervisor } from "../../../agents/extensions/reasoning/reasoning-supervisor.js";
export declare class ReasoningToolSuite {
    private supervisor;
    constructor(supervisor: ReasoningSupervisor);
    getTools(): ToolDefinition[];
}
