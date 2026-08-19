/**
 * verification-evidence-supervisor.ts
 *
 * Master Verification Evidence Supervisor coordinating evidence recording,
 * stop-gate turn completion evaluation, and epistemic insights reporting (Phase 92 / ADR-044).
 */
import type { SessionInsightsReport, VerificationEvidenceRecord, VerificationStopGateEvaluation } from "../../../core/contracts/verification-evidence.contracts.js";
import { DeterministicEvidenceLedger } from "../../../tooling/extensions/evidence/deterministic-evidence-ledger.js";
import { BroccoliEvidenceSubstrate } from "../../../sessions/extensions/evidence/broccoli-evidence-substrate.js";
export declare class VerificationEvidenceSupervisor {
    private ledger;
    private substrate;
    constructor(ledger: DeterministicEvidenceLedger, substrate: BroccoliEvidenceSubstrate);
    /**
     * Records a verification evidence entry.
     */
    recordEvidence(entry: Omit<VerificationEvidenceRecord, "id" | "timestamp">): VerificationEvidenceRecord;
    /**
     * Tracks a modified file in the active turn.
     */
    trackFileModification(filePath: string): void;
    /**
     * Evaluates if turn completion is safe or requires a verification nudge.
     */
    checkStopGate(): VerificationStopGateEvaluation;
    /**
     * Generates a comprehensive session verification insights report.
     */
    getInsights(totalFrames?: number): SessionInsightsReport;
    /**
     * Returns all recorded evidence.
     */
    getRecords(): readonly VerificationEvidenceRecord[];
    /**
     * Returns all modified code files.
     */
    getModifiedFiles(): readonly string[];
    auditHealth(): import("../../../core/contracts/verification-evidence.contracts.js").VerificationEvidenceHealthAuditReport;
    getMetrics(): import("../../../core/contracts/verification-evidence.contracts.js").VerificationEvidenceMetricsReport;
    getGroupedEvidence(groupBy?: any, sortBy?: any, direction?: any): readonly import("../../../core/contracts/verification-evidence.contracts.js").VerificationEvidenceGroupedLane[];
    queryDsl(query: any): readonly VerificationEvidenceRecord[];
    bulkPurge(evidenceIds: readonly string[]): import("../../../core/contracts/verification-evidence.contracts.js").VerificationEvidenceBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
    getSubstrate(): BroccoliEvidenceSubstrate;
    getLedger(): DeterministicEvidenceLedger;
}
