/**
 * deterministic-evidence-ledger.ts
 *
 * In-memory zero-GC coding verification evidence ledger & stop-gate evaluator (Phase 92 / ADR-044).
 */
import type { SessionInsightsReport, VerificationEvidenceRecord, VerificationStopGateEvaluation } from "../../../core/contracts/verification-evidence.contracts.js";
export declare class DeterministicEvidenceLedger {
    private records;
    private modifiedFiles;
    private globalSequence;
    constructor();
    /**
     * Returns true if the file path represents actionable source code.
     */
    isCodeFile(filePath: string): boolean;
    /**
     * Records a modified file in the active turn.
     */
    recordModifiedFile(filePath: string): void;
    /**
     * Records a verification evidence entry.
     */
    recordEvidence(entry: Omit<VerificationEvidenceRecord, "id" | "timestamp">): VerificationEvidenceRecord;
    /**
     * Evaluates if turn completion is safe or if a verification nudge is required.
     */
    evaluateStopGate(): VerificationStopGateEvaluation;
    /**
     * Generates comprehensive session insights report.
     */
    generateInsightsReport(totalFrames?: number): SessionInsightsReport;
    /**
     * Returns all recorded evidence entries.
     */
    getRecords(): readonly VerificationEvidenceRecord[];
    /**
     * Returns all currently modified code files.
     */
    getModifiedCodeFiles(): readonly string[];
    /**
     * Clears state.
     */
    reset(): void;
    formatEvidence(record: VerificationEvidenceRecord): string;
    formatEvaluation(evalResult: VerificationStopGateEvaluation): string;
}
