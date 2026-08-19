/**
 * threat-firewall-supervisor.ts
 *
 * Master Threat Firewall Supervisor managing pre-execution command checks,
 * prompt injection defense, and security telemetry (Phase 86 / ADR-038).
 */
import type { ThreatFinding, ThreatScanResult, ThreatTrustLevel, ThreatWorkspaceSnapshot } from "../../../core/contracts/threat.contracts.js";
import { DeterministicThreatScanner } from "../../../tooling/extensions/threat/deterministic-threat-scanner.js";
import { BroccoliThreatSubstrate } from "../../../sessions/extensions/threat/broccoli-threat-substrate.js";
export declare class ThreatFirewallSupervisor {
    private scanner;
    private substrate;
    constructor(scanner: DeterministicThreatScanner, substrate: BroccoliThreatSubstrate);
    /**
     * Scans an arbitrary text payload (code, prompt, tool output) and records the audit verdict.
     */
    scan(payload: string, trustLevel?: ThreatTrustLevel, location?: string): ThreatScanResult;
    /**
     * Performs a rapid pre-flight safety check on a shell command string.
     */
    isCommandSafe(command: string): boolean;
    /**
     * Returns workspace stats.
     */
    getStats(): ThreatWorkspaceSnapshot;
    /**
     * Lists historical threat findings.
     */
    listFindings(limit?: number): readonly ThreatFinding[];
    /**
     * Lists historical scan results.
     */
    listScans(limit?: number): readonly ThreatScanResult[];
}
