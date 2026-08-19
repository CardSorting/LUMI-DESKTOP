/**
 * verification-evidence-supervisor.ts
 *
 * Master Verification Evidence Supervisor coordinating evidence recording,
 * stop-gate turn completion evaluation, and epistemic insights reporting (Phase 92 / ADR-044).
 */
import { DeterministicEvidenceLedger } from "../../../tooling/extensions/evidence/deterministic-evidence-ledger.js";
import { BroccoliEvidenceSubstrate } from "../../../sessions/extensions/evidence/broccoli-evidence-substrate.js";
export class VerificationEvidenceSupervisor {
    ledger;
    substrate;
    constructor(ledger, substrate) {
        this.ledger = ledger;
        this.substrate = substrate;
    }
    /**
     * Records a verification evidence entry.
     */
    recordEvidence(entry) {
        const record = this.ledger.recordEvidence(entry);
        this.substrate.addRecord(record);
        return record;
    }
    /**
     * Tracks a modified file in the active turn.
     */
    trackFileModification(filePath) {
        this.ledger.recordModifiedFile(filePath);
        if (this.ledger.isCodeFile(filePath)) {
            this.substrate.addModifiedFile(filePath);
        }
    }
    /**
     * Evaluates if turn completion is safe or requires a verification nudge.
     */
    checkStopGate() {
        return this.ledger.evaluateStopGate();
    }
    /**
     * Generates a comprehensive session verification insights report.
     */
    getInsights(totalFrames = 1) {
        return this.ledger.generateInsightsReport(totalFrames);
    }
    /**
     * Returns all recorded evidence.
     */
    getRecords() {
        return this.substrate.getRecords();
    }
    /**
     * Returns all modified code files.
     */
    getModifiedFiles() {
        return this.substrate.getModifiedFiles();
    }
    auditHealth() {
        return this.substrate.auditHealth();
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    getGroupedEvidence(groupBy, sortBy, direction) {
        return this.substrate.getGroupedEvidence(groupBy, sortBy, direction);
    }
    queryDsl(query) {
        return this.substrate.queryEvidenceDsl(query);
    }
    bulkPurge(evidenceIds) {
        return this.substrate.bulkPurgeEvidence(evidenceIds);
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
    getLedger() {
        return this.ledger;
    }
}
