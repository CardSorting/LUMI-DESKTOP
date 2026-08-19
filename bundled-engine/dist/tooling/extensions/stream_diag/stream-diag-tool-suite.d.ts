/**
 * stream-diag-tool-suite.ts
 *
 * Model tool definitions exposing LLM Stream Diagnostics & Upstream Header Forensics
 * (Phase 130 / ADR-106 / Target #63).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import type { StreamDiagSupervisor } from "../../../agents/extensions/stream_diag/stream-diag-supervisor.js";
export declare class StreamDiagToolSuite {
    private readonly supervisor;
    constructor(supervisor: StreamDiagSupervisor);
    getTools(): ToolDefinition[];
}
