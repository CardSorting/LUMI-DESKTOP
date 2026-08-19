/**
 * env-probe-tool-suite.ts
 *
 * Model tool definitions exposing Toolchain Environment Probing & Prompt Hints
 * (Phase 134 / ADR-110 / Target #67).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import type { EnvProbeSupervisor } from "../../../agents/extensions/env_probe/env-probe-supervisor.js";
export declare class EnvProbeToolSuite {
    private readonly supervisor;
    constructor(supervisor: EnvProbeSupervisor);
    getTools(): ToolDefinition[];
}
