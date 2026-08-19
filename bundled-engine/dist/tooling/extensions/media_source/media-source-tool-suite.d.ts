/**
 * media-source-tool-suite.ts
 *
 * Model tool definitions exposing Unified Media Source Resolution to agents
 * (Phase 122 / ADR-098 / Target #55).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import type { MediaSourceSupervisor } from "../../../agents/extensions/media_source/media-source-supervisor.js";
export declare class MediaSourceToolSuite {
    private readonly supervisor;
    constructor(supervisor: MediaSourceSupervisor);
    getTools(): ToolDefinition[];
}
