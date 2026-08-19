/**
 * transcription-tool-suite.ts
 *
 * Model tool definitions exposing Multi-Provider Speech-to-Text Transcription to agents
 * (Phase 124 / ADR-100 / Target #57).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import type { TranscriptionSupervisor } from "../../../agents/extensions/transcription/transcription-supervisor.js";
export declare class TranscriptionToolSuite {
    private readonly supervisor;
    constructor(supervisor: TranscriptionSupervisor);
    getTools(): ToolDefinition[];
}
