/**
 * diagnostic-doctor-supervisor.ts
 *
 * Master supervisor coordinating system diagnostic audits, live subsystem probing,
 * orphaned session transcript salvage, and state integrity validation (Phase 97 / ADR-049).
 */
import { DeterministicDiagnosticDoctor } from "../../../tooling/extensions/doctor/deterministic-diagnostic-doctor.js";
import { BroccoliDoctorSubstrate } from "../../../sessions/extensions/doctor/broccoli-doctor-substrate.js";
export class DiagnosticDoctorSupervisor {
    doctor;
    substrate;
    constructor(doctor, substrate) {
        this.doctor = doctor;
        this.substrate = substrate;
    }
    /**
     * Executes a full system diagnostic audit and records the resulting report.
     */
    runDiagnostics(systemContext) {
        const report = this.doctor.runDiagnosticChecks(systemContext);
        this.substrate.recordReport(report);
        return report;
    }
    /**
     * Probes the health of a specific named subsystem.
     */
    probeSubsystem(subsystemName) {
        return this.doctor.probeSubsystemHealth(subsystemName);
    }
    /**
     * Non-destructively repairs and salvages an orphaned or corrupted session transcript.
     */
    salvageSession(sessionId, rawTranscript) {
        const salvage = this.doctor.salvageSessionTranscript(sessionId, rawTranscript);
        this.substrate.recordSalvage(salvage);
        return salvage;
    }
    /**
     * Retrieves the latest system diagnostic report.
     */
    getLatestReport() {
        return this.substrate.getLatestReport();
    }
    /**
     * Retrieves all session salvage audit records.
     */
    getSalvages() {
        return this.substrate.getSalvages();
    }
    getAllReports() {
        return this.substrate.listReports();
    }
    auditHealth() {
        return this.substrate.auditHealth();
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    getGroupedReports(groupBy, sortBy, direction) {
        return this.substrate.getGroupedReports(groupBy, sortBy, direction);
    }
    queryDsl(query) {
        return this.substrate.queryReportsDsl(query);
    }
    bulkPurge(reportIds) {
        return this.substrate.bulkPurgeReports(reportIds);
    }
    undo() {
        return this.substrate.undo();
    }
    redo() {
        return this.substrate.redo();
    }
    exportHtml() {
        return this.substrate.exportInteractiveHtmlView();
    }
    exportMarkdown() {
        return this.substrate.exportMarkdownReport();
    }
    exportCsv() {
        return this.substrate.exportCsvReport();
    }
    getSubstrate() {
        return this.substrate;
    }
}
