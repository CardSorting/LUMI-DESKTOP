/**
 * broccoli-redaction-substrate.ts
 *
 * In-memory Broccolidb repository for secret redaction matches and path safety events (Phase 95 / ADR-047).
 */
import type { PathSafetyDecision, RedactionMatch, SecretRedactionWorkspaceSnapshot } from "../../../core/contracts/secret-redaction.contracts.js";
export declare class BroccoliRedactionSubstrate {
    private matches;
    private blockedAccessAttempts;
    constructor();
    recordMatches(matches: readonly RedactionMatch[]): void;
    recordBlockedAccess(decision: PathSafetyDecision): void;
    getMatches(): readonly RedactionMatch[];
    getBlockedAccessAttempts(): readonly PathSafetyDecision[];
    exportSnapshot(): SecretRedactionWorkspaceSnapshot;
    importSnapshot(snapshot: SecretRedactionWorkspaceSnapshot): void;
    clear(): void;
}
