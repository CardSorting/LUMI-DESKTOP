/**
 * otlp-tool-suite.ts
 *
 * Model tool surface for the OpenTelemetry (OTLP) Distributed Tracing Subsystem (Phase 98 / ADR-128).
 * Exposes 9 specialized model tools covering span lifecycles, visual ASCII trace waterfalls,
 * proportional flame graphs, bottleneck diagnostics, tag filtering, and OTLP JSON serialization.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { OtlpSupervisor } from "../../../agents/extensions/otlp/otlp-supervisor.js";
export declare class OtlpToolSuite {
    private readonly supervisor;
    constructor(supervisor: OtlpSupervisor);
    getTools(): readonly ToolDefinition[];
}
