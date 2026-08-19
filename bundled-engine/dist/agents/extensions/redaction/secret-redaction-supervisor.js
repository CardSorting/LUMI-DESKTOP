/**
 * secret-redaction-supervisor.ts
 *
 * Master supervisor coordinating secret redaction, query masking, and path safety gating (Phase 95 / ADR-047).
 */
import { DeterministicSecretRedactor } from "../../../tooling/extensions/redaction/deterministic-secret-redactor.js";
import { BroccoliRedactionSubstrate } from "../../../sessions/extensions/redaction/broccoli-redaction-substrate.js";
export class SecretRedactionSupervisor {
    redactor;
    substrate;
    constructor(redactor, substrate) {
        this.redactor = redactor;
        this.substrate = substrate;
    }
    /**
     * Scans and sanitizes secrets from text, persisting matches to the Broccolidb substrate.
     */
    redactText(text) {
        const result = this.redactor.redact(text);
        if (result.matches.length > 0) {
            this.substrate.recordMatches(result.matches);
        }
        return result;
    }
    /**
     * Evaluates path safety and logs blocked attempts to the substrate.
     */
    evaluatePathSafety(targetPath, mode = "read") {
        const decision = this.redactor.evaluatePathSafety(targetPath, mode);
        if (decision.action !== "allow") {
            this.substrate.recordBlockedAccess(decision);
        }
        return decision;
    }
    /**
     * Retrieves all recorded redaction matches.
     */
    getMatches() {
        return this.substrate.getMatches();
    }
    /**
     * Retrieves all blocked path access attempts.
     */
    getBlockedAccessAttempts() {
        return this.substrate.getBlockedAccessAttempts();
    }
}
