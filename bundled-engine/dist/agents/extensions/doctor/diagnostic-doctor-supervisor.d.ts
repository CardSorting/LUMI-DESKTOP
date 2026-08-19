/**
 * diagnostic-doctor-supervisor.ts
 *
 * Master supervisor coordinating system diagnostic audits, live subsystem probing,
 * orphaned session transcript salvage, and state integrity validation (Phase 97 / ADR-049).
 */
import type { DiagnosticCheckResult, SessionSalvageReport, SystemDiagnosticReport } from "../../../core/contracts/diagnostic-doctor.contracts.js";
import { DeterministicDiagnosticDoctor } from "../../../tooling/extensions/doctor/deterministic-diagnostic-doctor.js";
import { BroccoliDoctorSubstrate } from "../../../sessions/extensions/doctor/broccoli-doctor-substrate.js";
export declare class DiagnosticDoctorSupervisor {
    private doctor;
    private substrate;
    constructor(doctor: DeterministicDiagnosticDoctor, substrate: BroccoliDoctorSubstrate);
    /**
     * Executes a full system diagnostic audit and records the resulting report.
     */
    runDiagnostics(systemContext?: Record<string, unknown>): SystemDiagnosticReport;
    /**
     * Probes the health of a specific named subsystem.
     */
    probeSubsystem(subsystemName: string): DiagnosticCheckResult;
    /**
     * Non-destructively repairs and salvages an orphaned or corrupted session transcript.
     */
    salvageSession(sessionId: string, rawTranscript: readonly Record<string, unknown>[]): SessionSalvageReport;
    /**
     * Retrieves the latest system diagnostic report.
     */
    getLatestReport(): SystemDiagnosticReport | undefined;
    /**
     * Retrieves all session salvage audit records.
     */
    getSalvages(): readonly SessionSalvageReport[];
    getAllReports(): readonly SystemDiagnosticReport[];
    auditHealth(): import("../../../core/contracts/diagnostic-doctor.contracts.js").DiagnosticDoctorHealthAuditReport;
    getMetrics(): import("../../../core/contracts/diagnostic-doctor.contracts.js").DiagnosticDoctorMetricsReport;
    getGroupedReports(groupBy?: any, sortBy?: any, direction?: any): readonly import("../../../core/contracts/diagnostic-doctor.contracts.js").DiagnosticDoctorGroupedLane[];
    queryDsl(query: any): readonly SystemDiagnosticReport[];
    bulkPurge(reportIds: readonly string[]): import("../../../core/contracts/diagnostic-doctor.contracts.js").DiagnosticDoctorBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
    getSubstrate(): BroccoliDoctorSubstrate;
}
