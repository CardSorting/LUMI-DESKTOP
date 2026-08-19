import type { CredentialAccount, CredentialStatus } from "../../../core/contracts/credential.contracts.js";
/**
 * Axiomatic Credential Circuit Breaker & Terminal Fault Classifier.
 */
export declare class CredentialCircuitBreaker {
    isTerminalAuthError(errorReason: string): boolean;
    evaluateAccountStatus(account: CredentialAccount, nowMs?: number): {
        status: CredentialStatus;
        canAttempt: boolean;
    };
    classifyFailure(account: CredentialAccount, errorReason: string, nowMs?: number): {
        newStatus: CredentialStatus;
        cooldownMs: number;
        isTerminal: boolean;
    };
}
