/**
 * wake-word-tool-suite.ts
 *
 * Model tool definitions exposing Acoustic Wake-Word Detection to agents
 * (Phase 121 / ADR-097 / Target #54).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import type { WakeWordSupervisor } from "../../../agents/extensions/wake_word/wake-word-supervisor.js";
export declare class WakeWordToolSuite {
    private readonly supervisor;
    constructor(supervisor: WakeWordSupervisor);
    getTools(): ToolDefinition[];
}
