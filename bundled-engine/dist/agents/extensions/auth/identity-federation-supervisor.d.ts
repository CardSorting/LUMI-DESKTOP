/**
 * identity-federation-supervisor.ts
 *
 * Master supervisor coordinating multi-provider identity federation, OAuth2 PKCE device flows,
 * token lease rotation, and subscription tier governance (Phase 98 / ADR-052).
 */
import type { AuthProviderId, DeviceAuthorizationPending, SubscriptionEntitlement, SubscriptionTier, TokenLeaseRecord } from "../../../core/contracts/identity-federation.contracts.js";
import { DeterministicAuthFederator } from "../../../tooling/extensions/auth/deterministic-auth-federator.js";
import { BroccoliAuthSubstrate } from "../../../sessions/extensions/auth/broccoli-auth-substrate.js";
export declare class IdentityFederationSupervisor {
    private federator;
    private substrate;
    constructor(federator: DeterministicAuthFederator, substrate: BroccoliAuthSubstrate);
    /**
     * Initiates a deterministic OAuth2 device authorization flow for an AI provider.
     */
    initiateAuth(providerId: AuthProviderId, clientId?: string, scopes?: readonly string[]): DeviceAuthorizationPending;
    /**
     * Completes device code authorization and stores the active token lease.
     */
    completeDeviceAuth(deviceCode: string, providerId: AuthProviderId, tier?: SubscriptionTier): TokenLeaseRecord;
    /**
     * Retrieves the active token lease for a provider.
     */
    getActiveLease(providerId: AuthProviderId): TokenLeaseRecord | undefined;
    /**
     * Revokes an active token lease for a provider.
     */
    revokeAuth(providerId: AuthProviderId): boolean;
    /**
     * Verifies and checks entitlements for a specific authenticated provider.
     */
    checkEntitlements(providerId: AuthProviderId): SubscriptionEntitlement;
    /**
     * Refreshes and updates an active token lease for a provider.
     */
    refreshTokenLease(providerId: AuthProviderId): TokenLeaseRecord | undefined;
    getAllLeases(): readonly TokenLeaseRecord[];
    auditHealth(): import("../../../core/contracts/identity-federation.contracts.js").IdentityFederationHealthAuditReport;
    getMetrics(): import("../../../core/contracts/identity-federation.contracts.js").IdentityFederationMetricsReport;
    getGroupedLeases(groupBy?: any, sortBy?: any, direction?: any): readonly import("../../../core/contracts/identity-federation.contracts.js").IdentityFederationGroupedLane[];
    queryDsl(query: any): readonly TokenLeaseRecord[];
    bulkPurge(leaseIds: readonly string[]): import("../../../core/contracts/identity-federation.contracts.js").IdentityFederationBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
    getSubstrate(): BroccoliAuthSubstrate;
    getFederator(): DeterministicAuthFederator;
}
