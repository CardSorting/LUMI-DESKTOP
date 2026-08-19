/**
 * stealth-browser-tool-suite.ts
 *
 * Model tool definitions exposing Camoufox Stealth Browser Engine, Accessibility Ref
 * Navigation, Loopback Rewriting, and Storage to agents and CLI (Phase 111 / ADR-087 / Target #44).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import type { StealthBrowserSupervisor } from "../../../agents/extensions/stealth_browser/stealth-browser-supervisor.js";
export declare class StealthBrowserToolSuite {
    private readonly supervisor;
    constructor(supervisor: StealthBrowserSupervisor);
    getTools(): ToolDefinition[];
}
