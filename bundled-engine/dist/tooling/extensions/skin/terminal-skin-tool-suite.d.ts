/**
 * terminal-skin-tool-suite.ts
 *
 * Model tool suite exposing banner rendering, theme palette lookups, and theme switches (Phase 100 / ADR-054).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { TerminalSkinSupervisor } from "../../../agents/extensions/skin/terminal-skin-supervisor.js";
export declare class TerminalSkinToolSuite {
    private supervisor;
    constructor(supervisor: TerminalSkinSupervisor);
    getTools(): ToolDefinition[];
}
