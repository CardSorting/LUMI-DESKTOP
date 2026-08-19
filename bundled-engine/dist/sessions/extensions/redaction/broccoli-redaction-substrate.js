/**
 * broccoli-redaction-substrate.ts
 *
 * In-memory Broccolidb repository for secret redaction matches and path safety events (Phase 95 / ADR-047).
 */
export class BroccoliRedactionSubstrate {
    matches;
    blockedAccessAttempts;
    constructor() {
        this.matches = [];
        this.blockedAccessAttempts = [];
    }
    recordMatches(matches) {
        for (let i = 0; i < matches.length; i++) {
            this.matches.push(matches[i]);
        }
        if (this.matches.length > 1000) {
            this.matches.splice(0, this.matches.length - 1000);
        }
    }
    recordBlockedAccess(decision) {
        this.blockedAccessAttempts.push(decision);
        if (this.blockedAccessAttempts.length > 500) {
            this.blockedAccessAttempts.shift();
        }
    }
    getMatches() {
        return this.matches;
    }
    getBlockedAccessAttempts() {
        return this.blockedAccessAttempts;
    }
    exportSnapshot() {
        return {
            totalRedactions: this.matches.length,
            activeMatches: [...this.matches],
            blockedAccessAttempts: [...this.blockedAccessAttempts],
            timestamp: Date.now(),
        };
    }
    importSnapshot(snapshot) {
        this.matches = [...snapshot.activeMatches];
        this.blockedAccessAttempts = [...snapshot.blockedAccessAttempts];
    }
    clear() {
        this.matches = [];
        this.blockedAccessAttempts = [];
    }
}
