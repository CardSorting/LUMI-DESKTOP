/**
 * secret-redaction-supervisor.ts
 *
 * Master supervisor coordinating secret redaction, query masking, and path safety gating (Phase 95 / ADR-047).
 */
import type { PathSafetyDecision, RedactionMatch, RedactionResult } from "../../../core/contracts/secret-redaction.contracts.js";
import { DeterministicSecretRedactor } from "../../../tooling/extensions/redaction/deterministic-secret-redactor.js";
import { BroccoliRedactionSubstrate } from "../../../sessions/extensions/redaction/broccoli-redaction-substrate.js";
export declare class SecretRedactionSupervisor {
    private redactor;
    private substrate;
    constructor(redactor: DeterministicSecretRedactor, substrate: BroccoliRedactionSubstrate);
    /**
     * Scans and sanitizes secrets from text, persisting matches to the Broccolidb substrate.
     */
    redactText(text: string): RedactionResult;
    /**
     * Evaluates path safety and logs blocked attempts to the substrate.
     */
    evaluatePathSafety(targetPath: string, mode?: "read" | "write"): PathSafetyDecision;
    /**
     * Retrieves all recorded redaction matches.
     */
    getMatches(): readonly RedactionMatch[];
    /**
     * Retrieves all blocked path access attempts.
     */
    getBlockedAccessAttempts(): readonly PathSafetyDecision[];
}
