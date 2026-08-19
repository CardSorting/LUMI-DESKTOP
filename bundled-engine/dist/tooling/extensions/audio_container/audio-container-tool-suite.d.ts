/**
 * audio-container-tool-suite.ts
 *
 * Model tool definitions exposing Audio Container Magic-Byte Sniffer, Streaming Audio Cache
 * & Voice Extension Repair Subsystem to agents and CLI (Phase 114 / ADR-090 / Target #47).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import type { AudioContainerSupervisor } from "../../../agents/extensions/audio_container/audio-container-supervisor.js";
export declare class AudioContainerToolSuite {
    private readonly supervisor;
    constructor(supervisor: AudioContainerSupervisor);
    getTools(): ToolDefinition[];
}
