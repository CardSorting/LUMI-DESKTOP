/**
 * threat-firewall-tool-suite.ts
 *
 * Model tool surface for Threat Pattern Scanner & Security Firewall (Phase 86 / ADR-038).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { ThreatFirewallSupervisor } from "../../../agents/extensions/threat/threat-firewall-supervisor.js";
export declare class ThreatFirewallToolSuite {
    private readonly supervisor;
    constructor(supervisor: ThreatFirewallSupervisor);
    getTools(): ToolDefinition[];
}
