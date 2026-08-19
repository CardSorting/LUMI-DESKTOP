/**
 * approval-hash-ledger.ts
 *
 * SHA-256 cryptographic command canonicalizer and fast-lookup approval ledger.
 * Manages session-scoped and persistent allowlist grants with O(1) hash verification.
 */
export declare class ApprovalHashLedger {
    private readonly sessionGrants;
    private readonly persistentGrants;
    /**
     * Computes a canonical SHA-256 hash of the normalized command or action target.
     */
    computeHash(target: string): string;
    /**
     * Grants session-level authorization for the given command hash.
     */
    grantSessionAllow(hash: string): void;
    /**
     * Grants persistent authorization for the given command hash across sessions.
     */
    grantPersistentAllow(hash: string): void;
    /**
     * Checks if a command hash has been authorized (session or persistent).
     */
    isGranted(hash: string): boolean;
    /**
     * Revokes authorization for a command hash.
     */
    revokeGrant(hash: string): boolean;
    getSessionGrants(): readonly string[];
    getPersistentGrants(): readonly string[];
    clearSessionGrants(): void;
    clearAll(): void;
}
