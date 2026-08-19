/**
 * auxiliary-router-tool-suite.ts
 *
 * Model tool suite exposing dynamic user auxiliary routing, task overrides, and provider configuration (Phase 101 / ADR-055).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { AuxiliaryRouterSupervisor } from "../../../agents/extensions/router/auxiliary-router-supervisor.js";
export declare class AuxiliaryRouterToolSuite {
    private supervisor;
    constructor(supervisor: AuxiliaryRouterSupervisor);
    getTools(): ToolDefinition[];
}
