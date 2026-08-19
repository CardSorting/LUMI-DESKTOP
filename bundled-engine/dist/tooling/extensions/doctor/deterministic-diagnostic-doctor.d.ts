/**
 * deterministic-diagnostic-doctor.ts
 *
 * Deterministic in-memory diagnostic doctor for health verification, live probing,
 * and orphaned session transcript salvage (Phase 97 / ADR-049).
 */
import type { DiagnosticCheckResult, SessionSalvageReport, SystemDiagnosticReport } from "../../../core/contracts/diagnostic-doctor.contracts.js";
export declare class DeterministicDiagnosticDoctor {
    /**
     * Runs a suite of deterministic health checks against the monolithic runtime environment.
     */
    runDiagnosticChecks(systemContext?: Record<string, unknown>): SystemDiagnosticReport;
    /**
     * Probes the health of a specific named subsystem.
     */
    probeSubsystemHealth(subsystemName: string): DiagnosticCheckResult;
    /**
     * Inspects and repairs damaged, orphaned, or hanging session transcripts non-destructively.
     */
    salvageSessionTranscript(sessionId: string, rawTranscript: readonly Record<string, unknown>[]): SessionSalvageReport;
    formatDiagnosticCheck(check: DiagnosticCheckResult): string;
    formatSalvageReport(salvage: SessionSalvageReport): string;
}
