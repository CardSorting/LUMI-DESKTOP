/**
 * streaming-scrubber-tool-suite.ts
 *
 * Model tool surface for Deterministic Streaming Reasoning Scrubber, Delta Filtration
 * & Boundary Gated Holdback Buffer (Phase 137 / ADR-113 / Target #77):
 * 30 specialized model tools for scrubbing stream deltas, flushing session buffers,
 * querying DSL, swimlanes, dashboards, and HTML/Markdown/CSV exports.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { StreamingScrubberSupervisor } from "../../../agents/extensions/streaming_scrubber/streaming-scrubber-supervisor.js";
export declare class StreamingScrubberToolSuite {
    private readonly supervisor;
    private readonly snapshotManager;
    constructor(supervisor: StreamingScrubberSupervisor);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
