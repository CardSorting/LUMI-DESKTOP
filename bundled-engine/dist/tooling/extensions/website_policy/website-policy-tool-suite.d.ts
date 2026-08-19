/**
 * website-policy-tool-suite.ts
 *
 * Model tool definitions exposing Website Access Policy and Domain Blocklist to agents
 * (Phase 120 / ADR-096 / Target #53).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import type { WebsitePolicySupervisor } from "../../../agents/extensions/website_policy/website-policy-supervisor.js";
export declare class WebsitePolicyToolSuite {
    private readonly supervisor;
    constructor(supervisor: WebsitePolicySupervisor);
    getTools(): ToolDefinition[];
}
