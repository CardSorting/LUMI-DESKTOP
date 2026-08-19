/**
 * threat-firewall-supervisor.ts
 *
 * Master Threat Firewall Supervisor managing pre-execution command checks,
 * prompt injection defense, and security telemetry (Phase 86 / ADR-038).
 */
import { DeterministicThreatScanner } from "../../../tooling/extensions/threat/deterministic-threat-scanner.js";
import { BroccoliThreatSubstrate } from "../../../sessions/extensions/threat/broccoli-threat-substrate.js";
export class ThreatFirewallSupervisor {
    scanner;
    substrate;
    constructor(scanner, substrate) {
        this.scanner = scanner;
        this.substrate = substrate;
    }
    /**
     * Scans an arbitrary text payload (code, prompt, tool output) and records the audit verdict.
     */
    scan(payload, trustLevel = "community", location) {
        const result = this.scanner.scanPayload(payload, trustLevel, location);
        this.substrate.recordScan(result);
        return result;
    }
    /**
     * Performs a rapid pre-flight safety check on a shell command string.
     */
    isCommandSafe(command) {
        const result = this.scan(command, "community", "pre-exec-command");
        return result.verdict !== "block";
    }
    /**
     * Returns workspace stats.
     */
    getStats() {
        return this.substrate.exportSnapshot();
    }
    /**
     * Lists historical threat findings.
     */
    listFindings(limit = 50) {
        return this.substrate.listFindings(limit);
    }
    /**
     * Lists historical scan results.
     */
    listScans(limit = 20) {
        return this.substrate.listScans(limit);
    }
}
