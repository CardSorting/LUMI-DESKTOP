/**
 * deterministic-secret-redactor.ts
 *
 * Deterministic, zero-GC Secret Redaction, Query Masking, and Sensitive Path Safety Engine (Phase 95 / ADR-047).
 */
import type { PathSafetyDecision, RedactionResult } from "../../../core/contracts/secret-redaction.contracts.js";
export declare class DeterministicSecretRedactor {
    private patterns;
    private deniedPathSubstrings;
    private approvalPathSubstrings;
    constructor();
    /**
     * Masks a secret string according to the partial preservation policy:
     * Tokens < 18 chars are fully masked.
     * Tokens >= 18 chars preserve first 6 and last 4 characters.
     */
    maskSecret(secret: string, patternName: string): string;
    /**
     * Scans and redacts all secrets and credentials from a text string.
     */
    redact(text: string): RedactionResult;
    /**
     * Evaluates if a file path is sensitive, denied, or requires interactive approval.
     */
    evaluatePathSafety(targetPath: string, mode?: "read" | "write"): PathSafetyDecision;
}
