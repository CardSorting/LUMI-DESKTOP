/**
 * approval-hash-ledger.ts
 *
 * SHA-256 cryptographic command canonicalizer and fast-lookup approval ledger.
 * Manages session-scoped and persistent allowlist grants with O(1) hash verification.
 */
import { createHash } from "node:crypto";
export class ApprovalHashLedger {
    sessionGrants = new Set();
    persistentGrants = new Set();
    /**
     * Computes a canonical SHA-256 hash of the normalized command or action target.
     */
    computeHash(target) {
        const normalized = target.trim().replace(/\s+/g, " ");
        return createHash("sha256").update(normalized, "utf-8").digest("hex");
    }
    /**
     * Grants session-level authorization for the given command hash.
     */
    grantSessionAllow(hash) {
        this.sessionGrants.add(hash);
    }
    /**
     * Grants persistent authorization for the given command hash across sessions.
     */
    grantPersistentAllow(hash) {
        this.persistentGrants.add(hash);
    }
    /**
     * Checks if a command hash has been authorized (session or persistent).
     */
    isGranted(hash) {
        return this.sessionGrants.has(hash) || this.persistentGrants.has(hash);
    }
    /**
     * Revokes authorization for a command hash.
     */
    revokeGrant(hash) {
        const s = this.sessionGrants.delete(hash);
        const p = this.persistentGrants.delete(hash);
        return s || p;
    }
    getSessionGrants() {
        return Array.from(this.sessionGrants);
    }
    getPersistentGrants() {
        return Array.from(this.persistentGrants);
    }
    clearSessionGrants() {
        this.sessionGrants.clear();
    }
    clearAll() {
        this.sessionGrants.clear();
        this.persistentGrants.clear();
    }
}
