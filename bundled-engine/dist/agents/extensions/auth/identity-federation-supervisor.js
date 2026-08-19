/**
 * identity-federation-supervisor.ts
 *
 * Master supervisor coordinating multi-provider identity federation, OAuth2 PKCE device flows,
 * token lease rotation, and subscription tier governance (Phase 98 / ADR-052).
 */
import { DeterministicAuthFederator } from "../../../tooling/extensions/auth/deterministic-auth-federator.js";
import { BroccoliAuthSubstrate } from "../../../sessions/extensions/auth/broccoli-auth-substrate.js";
export class IdentityFederationSupervisor {
    federator;
    substrate;
    constructor(federator, substrate) {
        this.federator = federator;
        this.substrate = substrate;
    }
    /**
     * Initiates a deterministic OAuth2 device authorization flow for an AI provider.
     */
    initiateAuth(providerId, clientId = "lumi-joy-client", scopes = ["read", "write", "inference"]) {
        const pending = this.federator.initiateDeviceFlow(providerId, clientId, scopes);
        this.substrate.recordPendingAuth(pending);
        return pending;
    }
    /**
     * Completes device code authorization and stores the active token lease.
     */
    completeDeviceAuth(deviceCode, providerId, tier = "pro") {
        const lease = this.federator.exchangeDeviceCode(deviceCode, providerId, tier);
        this.substrate.recordTokenLease(lease);
        return lease;
    }
    /**
     * Retrieves the active token lease for a provider.
     */
    getActiveLease(providerId) {
        return this.substrate.getTokenLease(providerId);
    }
    /**
     * Revokes an active token lease for a provider.
     */
    revokeAuth(providerId) {
        return this.substrate.revokeTokenLease(providerId);
    }
    /**
     * Verifies and checks entitlements for a specific authenticated provider.
     */
    checkEntitlements(providerId) {
        const lease = this.substrate.getTokenLease(providerId);
        const tier = lease ? lease.tier : "free";
        return this.federator.getEntitlements(tier);
    }
    /**
     * Refreshes and updates an active token lease for a provider.
     */
    refreshTokenLease(providerId) {
        const lease = this.substrate.getTokenLease(providerId);
        if (!lease) {
            return undefined;
        }
        const refreshed = this.federator.refreshTokenLease(lease);
        this.substrate.recordTokenLease(refreshed);
        return refreshed;
    }
    getAllLeases() {
        return this.substrate.listLeases();
    }
    auditHealth() {
        return this.substrate.auditHealth();
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    getGroupedLeases(groupBy, sortBy, direction) {
        return this.substrate.getGroupedLeases(groupBy, sortBy, direction);
    }
    queryDsl(query) {
        return this.substrate.queryLeasesDsl(query);
    }
    bulkPurge(leaseIds) {
        return this.substrate.bulkPurgeLeases(leaseIds);
    }
    undo() {
        return this.substrate.undo();
    }
    redo() {
        return this.substrate.redo();
    }
    exportHtml() {
        return this.substrate.exportInteractiveHtmlView();
    }
    exportMarkdown() {
        return this.substrate.exportMarkdownReport();
    }
    exportCsv() {
        return this.substrate.exportCsvReport();
    }
    getSubstrate() {
        return this.substrate;
    }
    getFederator() {
        return this.federator;
    }
}
