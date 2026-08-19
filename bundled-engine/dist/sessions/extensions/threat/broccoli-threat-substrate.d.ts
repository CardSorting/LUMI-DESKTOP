/**
 * broccoli-threat-substrate.ts
 *
 * In-memory Broccolidb substrate for threat findings, security scan results, and quarantine ledgers (Phase 86 / ADR-038).
 */
import type { ThreatFinding, ThreatScanResult, ThreatWorkspaceSnapshot } from "../../../core/contracts/threat.contracts.js";
export declare class BroccoliThreatSubstrate {
    private scans;
    private allFindings;
    private totalScannedBytes;
    private totalScans;
    private threatCount;
    private blockedCount;
    constructor();
    /**
     * Records a completed scan result in the ledger.
     */
    recordScan(result: ThreatScanResult): void;
    /**
     * Lists recent threat findings.
     */
    listFindings(limit?: number): readonly ThreatFinding[];
    /**
     * Returns recent scan results.
     */
    listScans(limit?: number): readonly ThreatScanResult[];
    /**
     * Exports full state snapshot.
     */
    exportSnapshot(): ThreatWorkspaceSnapshot;
    /**
     * Restores state from a snapshot.
     */
    importSnapshot(snapshot: ThreatWorkspaceSnapshot): void;
    /**
     * Clears all stored scan ledgers.
     */
    clear(): void;
}
