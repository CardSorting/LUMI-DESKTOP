/**
 * deterministic-threat-scanner.ts
 *
 * In-memory zero-GC threat pattern scanner and code safety firewall (Phase 86 / ADR-038).
 */
import type { ThreatScanResult, ThreatTrustLevel } from "../../../core/contracts/threat.contracts.js";
export declare class DeterministicThreatScanner {
    private static readonly MAX_SCAN_CHARS;
    private readonly rules;
    constructor();
    /**
     * Scans a text payload against compiled threat rules with bounded execution.
     */
    scanPayload(payload: string, trustLevel?: ThreatTrustLevel, location?: string): ThreatScanResult;
}
